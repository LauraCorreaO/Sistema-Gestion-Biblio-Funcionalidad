'use client';

import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

type StockPoint = {
  date: string;
  stock: number;
};

export function StockChart({ data }: { data: StockPoint[] }) {
  if (data.length === 0) {
    return (
      <div className='grid h-72 place-items-center rounded-lg border border-dashed text-sm text-muted-foreground'>
        Selecciona un libro con movimientos para ver la evolución del stock.
      </div>
    );
  }

  return (
    <div className='h-72 rounded-lg border p-3'>
      <ResponsiveContainer width='100%' height='100%'>
        <LineChart data={data} margin={{ left: 8, right: 16, top: 8, bottom: 8 }}>
          <CartesianGrid strokeDasharray='3 3' />
          <XAxis dataKey='date' tickLine={false} axisLine={false} />
          <YAxis tickLine={false} axisLine={false} allowDecimals={false} />
          <Tooltip />
          <Line type='monotone' dataKey='stock' stroke='var(--primary)' strokeWidth={2} dot />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
