import Link from 'next/link';
import { BookOpen, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function LandingPage() {
  return (
    <main className='min-h-svh bg-background'>
      <section className='mx-auto flex min-h-svh max-w-6xl flex-col justify-between px-6 py-8'>
        <nav className='flex items-center justify-between'>
          <div className='flex items-center gap-2 font-semibold'>
            <BookOpen className='size-5 text-primary' />
            Biblioteca
          </div>
          <Button asChild>
            <Link href='/login'>Iniciar sesion</Link>
          </Button>
        </nav>

        <div className='grid gap-10 py-16 lg:grid-cols-[1fr_420px] lg:items-center'>
          <div className='space-y-6'>
            <h1 className='max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl'>
              Sistema de Gestion de Biblioteca
            </h1>
            <p className='max-w-2xl text-lg text-muted-foreground'>
              Consulta libros, registra prestamos y devoluciones, administra maestros y controla roles desde un panel limpio.
            </p>
            <Button asChild size='lg'>
              <Link href='/login'>
                Iniciar sesion
                <ArrowRight />
              </Link>
            </Button>
          </div>

          <div className='rounded-lg border bg-card p-5 shadow-sm'>
            <div className='grid gap-3'>
              {['Catalogo de libros', 'Prestamos y devoluciones', 'Usuarios con roles'].map((item) => (
                <div key={item} className='rounded-md border bg-background p-4 text-sm font-medium'>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
