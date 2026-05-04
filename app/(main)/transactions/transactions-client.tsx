'use client';

import { useEffect, useMemo, useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { LibraryModal } from '@/components/library-modal';
import { StockChart } from '@/components/stock-chart';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

type Book = {
  id: string;
  name: string;
  stock: number;
};

type Transaction = {
  id: string;
  type: 'BORROW' | 'RETURN';
  quantity: number;
  createdAt: string;
  user: {
    name: string;
    email: string;
  };
};

type StockPoint = {
  date: string;
  stock: number;
};

export function TransactionsClient() {
  const [books, setBooks] = useState<Book[]>([]);
  const [bookId, setBookId] = useState('');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [chart, setChart] = useState<StockPoint[]>([]);
  const [open, setOpen] = useState(false);
  const [type, setType] = useState<'BORROW' | 'RETURN'>('BORROW');
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const selectedBook = useMemo(() => books.find((book) => book.id === bookId), [bookId, books]);

  async function loadBooks() {
    const response = await fetch('/api/books');
    const data = await response.json();
    const nextBooks = data.books ?? [];
    setBooks(nextBooks);
    setBookId((current) => current || nextBooks[0]?.id || '');
  }

  async function loadTransactions(nextBookId = bookId) {
    const url = nextBookId ? `/api/transactions?bookId=${nextBookId}` : '/api/transactions';
    const response = await fetch(url);
    const data = await response.json();
    setTransactions(data.transactions ?? []);
    setChart(data.chart ?? []);
  }

  useEffect(() => {
    let active = true;

    fetch('/api/books')
      .then((response) => response.json())
      .then((data) => {
        if (!active) {
          return;
        }

        const nextBooks = data.books ?? [];
        setBooks(nextBooks);
        setBookId((current) => current || nextBooks[0]?.id || '');
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    const url = bookId ? `/api/transactions?bookId=${bookId}` : '/api/transactions';

    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        if (active) {
          setTransactions(data.transactions ?? []);
          setChart(data.chart ?? []);
        }
      });

    return () => {
      active = false;
    };
  }, [bookId]);

  async function createTransaction(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage('');

    const response = await fetch('/api/transactions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ bookId, type, quantity }),
    });
    const data = await response.json();

    if (!response.ok) {
      setMessage(data.error ?? 'No se pudo crear el movimiento.');
      setLoading(false);
      return;
    }

    setOpen(false);
    setQuantity(1);
    setMessage('Movimiento creado correctamente.');
    await loadBooks();
    await loadTransactions(bookId);
    setLoading(false);
  }

  return (
    <div className='space-y-6'>
      <div className='flex flex-col gap-3 md:flex-row md:items-end md:justify-between'>
        <div className='space-y-2'>
          <label htmlFor='book-select' className='text-sm font-medium'>
            Libro
          </label>
          <select
            id='book-select'
            className='h-9 w-full rounded-md border bg-background px-3 text-sm md:w-80'
            value={bookId}
            onChange={(event) => setBookId(event.target.value)}
          >
            {books.map((book) => (
              <option key={book.id} value={book.id}>
                {book.name} - stock {book.stock}
              </option>
            ))}
          </select>
        </div>
        <Button onClick={() => setOpen(true)} disabled={!bookId}>
          <Plus />
          Agregar movimiento
        </Button>
      </div>

      {message ? <p className='rounded-md bg-muted px-3 py-2 text-sm'>{message}</p> : null}

      <section className='space-y-3'>
        <div>
          <h2 className='text-base font-semibold'>Evolucion de stock</h2>
          <p className='text-sm text-muted-foreground'>
            {selectedBook ? `${selectedBook.name}: ${selectedBook.stock} unidades disponibles` : 'Sin libro seleccionado'}
          </p>
        </div>
        <StockChart data={chart} />
      </section>

      <div className='rounded-lg border'>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Fecha</TableHead>
              <TableHead>Tipo</TableHead>
              <TableHead>Cantidad</TableHead>
              <TableHead>Usuario</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map((transaction) => (
              <TableRow key={transaction.id}>
                <TableCell className='max-w-48 truncate font-mono'>{transaction.id}</TableCell>
                <TableCell>{new Date(transaction.createdAt).toLocaleDateString()}</TableCell>
                <TableCell>{transaction.type}</TableCell>
                <TableCell>{transaction.quantity}</TableCell>
                <TableCell>{transaction.user.name || transaction.user.email}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <LibraryModal open={open} onClose={() => setOpen(false)} title='Agregar movimiento'>
        <form className='space-y-4' onSubmit={createTransaction}>
          <div className='space-y-2'>
            <label htmlFor='transaction-type' className='text-sm font-medium'>
              Tipo
            </label>
            <select
              id='transaction-type'
              className='h-9 w-full rounded-md border bg-background px-3 text-sm'
              value={type}
              onChange={(event) => setType(event.target.value as 'BORROW' | 'RETURN')}
            >
              <option value='BORROW'>BORROW</option>
              <option value='RETURN'>RETURN</option>
            </select>
          </div>
          <div className='space-y-2'>
            <label htmlFor='quantity' className='text-sm font-medium'>
              Cantidad
            </label>
            <Input
              id='quantity'
              type='number'
              min={1}
              value={quantity}
              onChange={(event) => setQuantity(Number(event.target.value))}
              required
            />
          </div>
          <div className='flex justify-end gap-2'>
            <Button type='button' variant='outline' onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button type='submit' disabled={loading}>
              {loading ? 'Creando...' : 'Crear'}
            </Button>
          </div>
        </form>
      </LibraryModal>
    </div>
  );
}
