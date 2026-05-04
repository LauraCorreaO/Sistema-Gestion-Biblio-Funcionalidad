import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import prisma from '@/lib/prisma';
import { SESSION_COOKIE } from '@/lib/auth';

const loginSchema = z.object({
  email: z.string().email(),
  name: z.string().min(2).optional(),
});

export async function POST(request: NextRequest) {
  const parsed = loginSchema.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json({ error: 'Datos de inicio de sesión inválidos.' }, { status: 400 });
  }

  const totalUsers = await prisma.user.count();
  const user = await prisma.user.upsert({
    where: { email: parsed.data.email },
    update: {
      enabled: true,
      deleted: false,
      ...(parsed.data.name ? { name: parsed.data.name } : {}),
    },
    create: {
      email: parsed.data.email,
      name: parsed.data.name ?? parsed.data.email.split('@')[0],
      role: totalUsers === 0 ? 'ADMIN' : 'USER',
    },
  });

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, user.id, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });

  return NextResponse.json({ user });
}
