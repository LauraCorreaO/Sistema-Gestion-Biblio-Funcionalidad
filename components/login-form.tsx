'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';

export function LoginForm({ className, ...props }: React.ComponentProps<'form'>) {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError('');

    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, name: name || undefined }),
    });
    const data = await response.json();

    if (!response.ok) {
      setError(data.error ?? 'No se pudo iniciar sesion.');
      setLoading(false);
      return;
    }

    router.push('/dashboard');
    router.refresh();
  }

  return (
    <form className={cn('flex flex-col gap-6', className)} onSubmit={handleSubmit} {...props}>
      <FieldGroup>
        <div className='flex flex-col items-center gap-1 text-center'>
          <h1 className='text-2xl font-bold'>Iniciar sesion</h1>
          <p className='text-sm text-balance text-muted-foreground'>
            Ingresa con tu correo. El primer usuario creado sera ADMIN.
          </p>
        </div>
        <Field>
          <FieldLabel htmlFor='name'>Nombre</FieldLabel>
          <Input
            id='name'
            type='text'
            placeholder='Laura Correa'
            value={name}
            onChange={(event) => setName(event.target.value)}
            className='bg-background'
          />
        </Field>
        <Field>
          <FieldLabel htmlFor='email'>Email</FieldLabel>
          <Input
            id='email'
            type='email'
            placeholder='correo@ejemplo.com'
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            className='bg-background'
          />
        </Field>
        {error ? <p className='rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive'>{error}</p> : null}
        <Field>
          <Button type='submit' disabled={loading}>
            {loading ? 'Entrando...' : 'Entrar'}
          </Button>
        </Field>
      </FieldGroup>
    </form>
  );
}
