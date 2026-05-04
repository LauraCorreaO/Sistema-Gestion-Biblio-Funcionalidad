'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { LibraryModal } from '@/components/library-modal';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

type LibraryUser = {
  id: string;
  email: string;
  name: string;
  role: 'ADMIN' | 'USER';
  createdAt: string;
};

export function UsersClient() {
  const [users, setUsers] = useState<LibraryUser[]>([]);
  const [selectedUser, setSelectedUser] = useState<LibraryUser | null>(null);
  const [role, setRole] = useState<'ADMIN' | 'USER'>('USER');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  async function loadUsers() {
    const response = await fetch('/api/users');
    const data = await response.json();
    setUsers(data.users ?? []);
  }

  useEffect(() => {
    let active = true;

    fetch('/api/users')
      .then((response) => response.json())
      .then((data) => {
        if (active) {
          setUsers(data.users ?? []);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  function openEditor(user: LibraryUser) {
    setSelectedUser(user);
    setRole(user.role);
    setMessage('');
  }

  async function updateRole(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!selectedUser) {
      return;
    }

    setLoading(true);
    const response = await fetch('/api/users', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: selectedUser.id, role }),
    });
    const data = await response.json();

    if (!response.ok) {
      setMessage(data.error ?? 'No se pudo actualizar el usuario.');
      setLoading(false);
      return;
    }

    setSelectedUser(null);
    setMessage('Rol actualizado correctamente.');
    await loadUsers();
    setLoading(false);
  }

  return (
    <div className='space-y-4'>
      {message ? <p className='rounded-md bg-muted px-3 py-2 text-sm'>{message}</p> : null}

      <div className='rounded-lg border'>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Rol</TableHead>
              <TableHead>Fecha creacion</TableHead>
              <TableHead className='text-right'>Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id}>
                <TableCell className='max-w-48 truncate font-mono'>{user.id}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>{user.role}</TableCell>
                <TableCell>{new Date(user.createdAt).toLocaleDateString()}</TableCell>
                <TableCell className='text-right'>
                  <Button variant='outline' onClick={() => openEditor(user)}>
                    Editar
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <LibraryModal open={Boolean(selectedUser)} onClose={() => setSelectedUser(null)} title='Editar usuario'>
        {selectedUser ? (
          <form className='space-y-4' onSubmit={updateRole}>
            <div className='space-y-2'>
              <label htmlFor='user-email' className='text-sm font-medium'>
                Email
              </label>
              <input
                id='user-email'
                value={selectedUser.email}
                readOnly
                className='h-9 w-full rounded-md border bg-muted px-3 text-sm'
              />
            </div>
            <div className='space-y-2'>
              <label htmlFor='user-role' className='text-sm font-medium'>
                Rol
              </label>
              <select
                id='user-role'
                className='h-9 w-full rounded-md border bg-background px-3 text-sm'
                value={role}
                onChange={(event) => setRole(event.target.value as 'ADMIN' | 'USER')}
              >
                <option value='ADMIN'>ADMIN</option>
                <option value='USER'>USER</option>
              </select>
            </div>
            <div className='flex justify-end gap-2'>
              <Button type='button' variant='outline' onClick={() => setSelectedUser(null)}>
                Cancelar
              </Button>
              <Button type='submit' disabled={loading}>
                {loading ? 'Guardando...' : 'Guardar'}
              </Button>
            </div>
          </form>
        ) : null}
      </LibraryModal>
    </div>
  );
}
