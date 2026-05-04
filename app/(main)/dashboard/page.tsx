import Link from 'next/link';
import { BookOpen, ClipboardList, Users } from 'lucide-react';
import prisma from '@/lib/prisma';
import { PageShell } from '@/components/page-shell';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { requireUser } from '@/lib/auth';

export default async function DashboardPage() {
  const user = await requireUser();
  const [books, transactions, users] = await Promise.all([
    prisma.book.count(),
    prisma.transaction.count(),
    user.role === 'ADMIN' ? prisma.user.count() : Promise.resolve(0),
  ]);

  return (
    <PageShell title='Panel general' description='Resumen operativo de la biblioteca.'>
      <div className='grid gap-4 md:grid-cols-3'>
        <Link href='/books'>
          <Card>
            <CardHeader className='flex-row items-center justify-between'>
              <CardTitle>Libros</CardTitle>
              <BookOpen className='size-4 text-muted-foreground' />
            </CardHeader>
            <CardContent className='text-3xl font-semibold'>{books}</CardContent>
          </Card>
        </Link>
        <Link href='/transactions'>
          <Card>
            <CardHeader className='flex-row items-center justify-between'>
              <CardTitle>Transacciones</CardTitle>
              <ClipboardList className='size-4 text-muted-foreground' />
            </CardHeader>
            <CardContent className='text-3xl font-semibold'>{transactions}</CardContent>
          </Card>
        </Link>
        {user.role === 'ADMIN' ? (
          <Link href='/users'>
            <Card>
              <CardHeader className='flex-row items-center justify-between'>
                <CardTitle>Usuarios</CardTitle>
                <Users className='size-4 text-muted-foreground' />
              </CardHeader>
              <CardContent className='text-3xl font-semibold'>{users}</CardContent>
            </Card>
          </Link>
        ) : null}
      </div>
    </PageShell>
  );
}
