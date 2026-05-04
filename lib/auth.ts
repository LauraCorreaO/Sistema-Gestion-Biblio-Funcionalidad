import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import prisma from '@/lib/prisma';
import type { Enum_Role } from '@/lib/generated/prisma/enums';

export const SESSION_COOKIE = 'library_session_user_id';

export type SessionUser = {
  id: string;
  email: string;
  name: string;
  role: Enum_Role;
  image: string | null;
};

export async function getCurrentUser(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const userId = cookieStore.get(SESSION_COOKIE)?.value;

  if (!userId) {
    return null;
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      image: true,
      enabled: true,
      deleted: true,
    },
  });

  if (!user || !user.enabled || user.deleted) {
    return null;
  }

  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    image: user.image,
  };
}

export async function requireUser() {
  const user = await getCurrentUser();

  if (!user) {
    redirect('/login');
  }

  return user;
}

export async function requireAdmin() {
  const user = await requireUser();

  if (user.role !== 'ADMIN') {
    redirect('/dashboard');
  }

  return user;
}
