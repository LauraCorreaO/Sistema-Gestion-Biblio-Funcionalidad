'use client';

import { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { LibraryModal } from '@/components/library-modal';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import type { SessionUser } from '@/lib/auth';

type Book = {
  id: string;
  name: string;
  stock: number;
  createdBy: {
    name: string;
    email: string;
  };
};

export function BooksClient({ currentUser }: { currentUser: SessionUser }) {
  const [books, setBooks] = useState<Book[]>([]);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [stock, setStock] = useState(0);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  async function loadBooks() {
    const response = await fetch('/api/books');
    const data = await response.json();
    setBooks(data.books ?? []);
  }

  useEffect(() => {
    let active = true;

    fetch('/api/books')
      .then((response) => response.json())
      .then((data) => {
        if (active) {
          setBooks(data.books ?? []);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  async function createBook(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage('');

    const response = await fetch('/api/books', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, stock }),
    });
    const data = await response.json();

    if (!response.ok) {
      setMessage(data.error ?? 'No se pudo crear el libro.');
      setLoading(false);
      return;
    }

    setName('');
    setStock(0);
    setOpen(false);
    setMessage('Libro creado correctamente.');
    await loadBooks();
    setLoading(false);
  }

  return (
    <div className='space-y-4'>
      <div className='flex items-center justify-between gap-3'>
        <p className='text-sm text-muted-foreground'>{books.length} libros registrados</p>
        {currentUser.role === 'ADMIN' ? (
          <Button onClick={() => setOpen(true)}>
            <Plus />
            Agregar
          </Button>
        ) : null}
      </div>

      {message ? <p className='rounded-md bg-muted px-3 py-2 text-sm'>{message}</p> : null}

      <div className='rounded-lg border'>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Nombre</TableHead>
              <TableHead>Stock</TableHead>
              <TableHead>Creado por</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {books.map((book) => (
              <TableRow key={book.id}>
                <TableCell className='max-w-48 truncate font-mono'>{book.id}</TableCell>
                <TableCell className='font-medium'>{book.name}</TableCell>
                <TableCell>{book.stock}</TableCell>
                <TableCell>{book.createdBy.name || book.createdBy.email}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <LibraryModal
        open={open}
        onClose={() => setOpen(false)}
        title='Agregar libro'
        description='Crea un maestro de libro con stock inicial.'
      >
        <form className='space-y-4' onSubmit={createBook}>
          <div className='space-y-2'>
            <label htmlFor='book-name' className='text-sm font-medium'>
              Nombre
            </label>
            <Input id='book-name' value={name} onChange={(event) => setName(event.target.value)} required />
          </div>
          <div className='space-y-2'>
            <label htmlFor='book-stock' className='text-sm font-medium'>
              Stock inicial
            </label>
            <Input
              id='book-stock'
              type='number'
              min={0}
              value={stock}
              onChange={(event) => setStock(Number(event.target.value))}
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
