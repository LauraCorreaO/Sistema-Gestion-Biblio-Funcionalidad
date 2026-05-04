'use client';

import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';

type LibraryModalProps = {
  title: string;
  description?: string;
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

export function LibraryModal({ title, description, open, onClose, children }: LibraryModalProps) {
  if (!open) {
    return null;
  }

  return (
    <div className='fixed inset-0 z-50 grid place-items-center bg-black/35 p-4'>
      <div className='w-full max-w-md rounded-lg bg-background p-5 shadow-xl ring-1 ring-border'>
        <div className='mb-4 flex items-start justify-between gap-4'>
          <div>
            <h2 className='text-lg font-semibold'>{title}</h2>
            {description ? <p className='text-sm text-muted-foreground'>{description}</p> : null}
          </div>
          <Button type='button' variant='ghost' size='icon' onClick={onClose} aria-label='Cerrar modal'>
            <X />
          </Button>
        </div>
        {children}
      </div>
    </div>
  );
}
