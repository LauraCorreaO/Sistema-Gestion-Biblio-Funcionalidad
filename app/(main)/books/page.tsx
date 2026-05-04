import { BooksClient } from './books-client';
import { PageShell } from '@/components/page-shell';
import { requireUser } from '@/lib/auth';

export default async function BooksPage() {
  const currentUser = await requireUser();

  return (
    <PageShell title='Maestros / Libros' description='Consulta el inventario y administra los libros disponibles.'>
      <BooksClient currentUser={currentUser} />
    </PageShell>
  );
}
