# StudyHive

so this is my study app. built it because i couldn't find anything that worked the way i actually study. most apps are either too simple or way too complicated with features nobody asked for.

still a work in progress tbh but the core stuff works.

---

## stack

React + TypeScript on the frontend, Supabase handling the backend (auth + db), styled with Tailwind and shadcn components. Vite for the build tooling because webpack gave me trust issues.

full list if you care:
- React 18 / TypeScript
- Vite
- Supabase (auth, database)
- Tailwind CSS + shadcn/ui
- React Router v6
- TanStack Query
- Zustand
- Framer Motion
- Recharts
- Zod + React Hook Form

## running it locally

needs Node.js and a Supabase project

```bash
git clone https://github.com/HARSHTIWARI345/studyhive.git
cd studyhive
npm install
```

make a `.env` in the root:

```
VITE_SUPABASE_URL=your_url_here
VITE_SUPABASE_ANON_KEY=your_key_here
```

then just:

```bash
npm run dev
```

opens on localhost:8080 (or wherever vite decides)

## other commands

```bash
npm run build       # production build
npm run preview     # preview the build
npm run lint        # eslint
npm run test        # vitest
```

## folder structure

nothing fancy

```
src/
  components/   ui stuff
  pages/        one file per route
  hooks/        custom hooks
  lib/           supabase client + utils
  types/        ts types

supabase/
  migrations/   db schema
```

## contributing

open an issue before starting anything big, saves everyone time. otherwise just fork → branch → pr, the usual.

## license

MIT, do whatever
