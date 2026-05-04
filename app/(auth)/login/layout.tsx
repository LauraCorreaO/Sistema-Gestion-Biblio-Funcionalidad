import type { Metadata } from 'next';
import '@/app/globals.css';

export const metadata: Metadata = {
  title: 'Biblioteca',
  description: 'Sistema de gestion de biblioteca',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang='en'
      className='h-full antialiased font-sans'
    >
      <body className='min-h-full flex flex-col'> {children}</body>
    </html>
  );
}
