'use client';

import { LoginForm } from '@/components/login-form';
import { BookOpen } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className='grid min-h-svh lg:grid-cols-[1fr_1.1fr]'>
      <div className='flex flex-col gap-4 p-6 md:p-10'>
        <div className='flex justify-center gap-2 md:justify-center'>
          <Link href='/' className='flex items-center gap-2 font-medium'>
            <BookOpen className='size-5 text-primary' />
            Biblioteca
          </Link>
        </div>
        <div className='flex flex-1 items-center justify-center'>
          <div className='w-full max-w-xs'>
            <LoginForm />
          </div>
        </div>
      </div>
      <div className='relative hidden bg-muted lg:block'>
        <div className='absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,.95),rgba(255,255,255,.65)),url("/Login.png")] bg-cover bg-center' />
        <div className='relative flex h-full items-end p-12'>
          <div className='max-w-lg space-y-3'>
            <h2 className='text-4xl font-semibold tracking-tight'>Gestiona prestamos con claridad.</h2>
            <p className='text-muted-foreground'>
              Libros, movimientos y usuarios quedan organizados en un solo flujo.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
