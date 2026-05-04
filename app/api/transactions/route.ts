import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import prisma from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';

const createTransactionSchema = z.object({
  bookId: z.string().min(1),
  type: z.enum(['BORROW', 'RETURN']),
  quantity: z.coerce.number().int().positive(),
});

function dateKey(date: Date) {
  return date.toISOString().slice(0, 10);
}

export async function GET(request: NextRequest) {
  const user = await getCurrentUser();

  if (!user) {
    return NextResponse.json({ error: 'No autenticado.' }, { status: 401 });
  }

  const bookId = request.nextUrl.searchParams.get('bookId') ?? undefined;

  const transactions = await prisma.transaction.findMany({
    where: bookId ? { bookId } : undefined,
    orderBy: { createdAt: 'desc' },
    include: {
      book: { select: { id: true, name: true, stock: true } },
      user: { select: { id: true, name: true, email: true } },
    },
  });

  const selectedBook = bookId
    ? await prisma.book.findUnique({
        where: { id: bookId },
        select: { stock: true },
      })
    : null;

  let runningStock = selectedBook?.stock ?? 0;
  const chart = [...transactions]
    .reduce<{ date: string; stock: number }[]>((acc, transaction) => {
      acc.push({ date: dateKey(transaction.createdAt), stock: runningStock });
      runningStock += transaction.type === 'BORROW' ? transaction.quantity : -transaction.quantity;
      return acc;
    }, [])
    .reverse()
    .filter((point, index, points) => point.date !== points[index + 1]?.date);

  return NextResponse.json({ transactions, chart });
}

export async function POST(request: NextRequest) {
  const user = await getCurrentUser();

  if (!user) {
    return NextResponse.json({ error: 'No autenticado.' }, { status: 401 });
  }

  const parsed = createTransactionSchema.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json({ error: 'Datos inválidos.' }, { status: 400 });
  }

  const { bookId, quantity, type } = parsed.data;

  try {
    const transaction = await prisma.$transaction(async (tx) => {
      const book = await tx.book.findUnique({ where: { id: bookId } });

      if (!book) {
        throw new Error('BOOK_NOT_FOUND');
      }

      if (type === 'BORROW' && book.stock < quantity) {
        throw new Error('INSUFFICIENT_STOCK');
      }

      await tx.book.update({
        where: { id: bookId },
        data: { stock: { increment: type === 'BORROW' ? -quantity : quantity } },
      });

      return tx.transaction.create({
        data: {
          type,
          quantity,
          bookId,
          userId: user.id,
        },
        include: {
          book: { select: { id: true, name: true, stock: true } },
          user: { select: { id: true, name: true, email: true } },
        },
      });
    });

    return NextResponse.json({ transaction }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === 'INSUFFICIENT_STOCK') {
      return NextResponse.json({ error: 'No hay stock suficiente para este préstamo.' }, { status: 400 });
    }

    if (error instanceof Error && error.message === 'BOOK_NOT_FOUND') {
      return NextResponse.json({ error: 'Libro no encontrado.' }, { status: 404 });
    }

    return NextResponse.json({ error: 'No se pudo crear el movimiento.' }, { status: 500 });
  }
}
