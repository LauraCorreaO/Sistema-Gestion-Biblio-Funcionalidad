import { PageShell } from '@/components/page-shell';
import { requireAdmin } from '@/lib/auth';
import { UsersClient } from './users-client';

export default async function UsersPage() {
  await requireAdmin();

  return (
    <PageShell title='Usuarios' description='Administra roles y accesos al sistema.'>
      <UsersClient />
    </PageShell>
  );
}
