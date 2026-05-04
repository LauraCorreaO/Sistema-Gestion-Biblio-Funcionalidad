# Sistema de Gestion de Biblioteca

Aplicacion fullstack con Next.js App Router, React, TailwindCSS, Prisma ORM y Supabase PostgreSQL.

Permite consultar libros, registrar prestamos y devoluciones, administrar maestros de libros y gestionar usuarios por rol.

## Roles

- `ADMIN`: acceso total, gestion de usuarios y creacion de libros.
- `USER`: consulta libros y registra transacciones.

## Estructura principal

```txt
app/
  (public)/page.tsx
  (auth)/login/page.tsx
  (main)/dashboard/page.tsx
  (main)/transactions/page.tsx
  (main)/books/page.tsx
  (main)/users/page.tsx
  api/auth/login/route.ts
  api/auth/logout/route.ts
  api/books/route.ts
  api/transactions/route.ts
  api/users/route.ts
components/
  library-modal.tsx
  stock-chart.tsx
  page-shell.tsx
lib/
  auth.ts
  prisma.ts
prisma/
  schema.prisma
  migrations/
```

## Variables de entorno

Crea `.env` con tu conexion de Supabase:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/postgres"
```

## Instalacion

```bash
npm install
npx prisma generate
npx prisma migrate deploy
npm run dev
```

El primer usuario que inicia sesion se crea como `ADMIN`. Los siguientes usuarios se crean como `USER` y pueden ser promovidos desde `/users`.

## Scripts

```bash
npm run dev
npm run lint
npm run build
```

## Base de datos

Modelos clave:

- `User`: email, nombre, rol y fecha de creacion.
- `Book`: nombre, stock, creador y fecha de creacion.
- `Transaction`: tipo `BORROW` o `RETURN`, cantidad, libro, usuario y fecha.

La migracion `20260504004542_library_management` agrega `Book`, `Transaction` y `Enum_TransactionType`.
