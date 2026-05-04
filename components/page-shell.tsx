import { SiteHeader } from '@/components/site-header';

type PageShellProps = {
  title: string;
  description: string;
  children: React.ReactNode;
};

export function PageShell({ title, description, children }: PageShellProps) {
  return (
    <>
      <SiteHeader />
      <main className='mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 p-4 md:p-6'>
        <div>
          <h1 className='text-2xl font-semibold tracking-tight'>{title}</h1>
          <p className='text-sm text-muted-foreground'>{description}</p>
        </div>
        {children}
      </main>
    </>
  );
}
