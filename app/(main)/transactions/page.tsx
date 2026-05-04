import { PageShell } from '@/components/page-shell';
import { requireUser } from '@/lib/auth';
import { TransactionsClient } from './transactions-client';

export default async function TransactionsPage() {
  await requireUser();

  return (
    <PageShell
      title='Transacciones'
      description='Registra prestamos y devoluciones, y revisa la evolucion de stock por libro.'
    >
      <TransactionsClient />
    </PageShell>
  );
}
