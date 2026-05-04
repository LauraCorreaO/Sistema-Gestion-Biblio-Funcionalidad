import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import prisma from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';

const updateUserSchema = z.object({
  id: z.string().min(1),
  role: z.enum(['ADMIN', 'USER']),
});

async function requireAdminResponse() {
  const user = await getCurrentUser();

  if (!user) {
    return { error: NextResponse.json({ error: 'No autenticado.' }, { status: 401 }) };
  }

  if (user.role !== 'ADMIN') {
    return { error: NextResponse.json({ error: 'No tienes permisos.' }, { status: 403 }) };
  }

  return { user };
}

export async function GET() {
  const guard = await requireAdminResponse();

  if (guard.error) {
    return guard.error;
  }

  const users = await prisma.user.findMany({
    orderBy: { createdAt: 'desc' },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      createdAt: true,
    },
  });

  return NextResponse.json({ users });
}

export async function PUT(request: NextRequest) {
  const guard = await requireAdminResponse();

  if (guard.error) {
    return guard.error;
  }

  const parsed = updateUserSchema.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json({ error: 'Datos inválidos.' }, { status: 400 });
  }

  const user = await prisma.user.update({
    where: { id: parsed.data.id },
    data: { role: parsed.data.role },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      createdAt: true,
    },
  });

  return NextResponse.json({ user });
}
