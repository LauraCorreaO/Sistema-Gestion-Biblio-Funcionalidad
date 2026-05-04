import type { Metadata } from 'next';
import '@/app/globals.css';

export const metadata: Metadata = {
  title: 'Biblioteca',
  description: 'Sistema de gestion de biblioteca',
};

export default function PublicLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang='es'
      className='h-full antialiased font-sans'
    >
      <body className='min-h-full bg-background text-foreground'>{children}</body>
    </html>
  );
}
