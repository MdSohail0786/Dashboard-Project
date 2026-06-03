# Learnspace — Student Dashboard

A dark-mode learning dashboard built with Next.js 14 (App Router), Supabase, Tailwind CSS, and Framer Motion.

## Getting Started

```bash
npm install
cp .env.example .env.local
# fill in your Supabase keys
npm run dev
```

## Architecture

### Server / Client split

Honestly this took me a bit to figure out, especially with the new App Router mental model.

The data fetching all lives in `app/dashboard/page.tsx` and `components/dashboard/CourseGrid.tsx`, both of which are React Server Components (no `"use client"` directive). They call Supabase using the `@supabase/supabase-js` client directly from Node — no client-side exposure of credentials.

The tricky part was that Framer Motion needs to run in the browser, so any component using `motion.*` or `whileHover` etc. must be a client component. I solved this by splitting: the RSC fetches and passes data as props down to client "leaf" components. `BentoTile`, `CourseCard`, `ProgressBar`, `Sidebar` are all client components. `CourseGrid` and `HeroTile` are server components that render those leaf components.

One thing I ran into: I originally tried to put the `motion` container (`BentoGrid`) at the page level as a server component, which doesn't work since it uses Framer. Moved it to its own client component and it just receives `children` from the server — that pattern works cleanly.

### Suspense + loading skeletons

`CourseGrid` is wrapped in `<Suspense fallback={<CourseSkeleton />}>` in the page component. While Supabase is resolving, the user sees shimmer skeletons that match the card shape. There's also a `loading.tsx` for the whole dashboard route that Next.js automatically uses during navigation.

### Animations

Tried to use spring physics everywhere instead of plain easing. The `BentoGrid` uses `staggerChildren` so tiles enter sequentially rather than all at once. Hover states use `type: "spring", stiffness: 300, damping: 20` — feels noticeably more alive than a CSS `transition`.

The sidebar "active pill" uses `layoutId="sidebar-active-pill"` which lets Framer Motion automatically animate the highlight sliding between nav items — that one's genuinely cool and took zero effort once I understood how layout animations work.

The `ProgressBar` component uses `useMotionValue` + `animate()` from Framer to animate the bar from 0 → the real value on mount, rather than CSS transitions, so it works with the actual fetched data.

### Supabase schema

```sql
create table courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  progress integer not null default 0,
  icon_name text not null default 'book-open',
  created_at timestamptz default now()
);

-- Seed data
insert into courses (title, progress, icon_name) values
  ('Advanced React Patterns', 74, 'code-2'),
  ('System Design Fundamentals', 41, 'server'),
  ('TypeScript Deep Dive', 88, 'file-code'),
  ('Next.js 14 Mastery', 22, 'layout-dashboard');
```

RLS: I left RLS disabled for the purposes of this demo since it's read-only public data. In a real app I'd enable it and use the anon key with a policy like `select for all using (true)` for public course data, or scope to authenticated users if courses are per-user.

### Error handling

If the Supabase credentials are missing or the query fails, `CourseGrid` catches the error and renders demo data instead of crashing. A small amber banner tells the user they're seeing demo data. I chose this over a full error boundary because the rest of the dashboard still works fine without live course data.

## Challenges

The hardest part was the dynamic icon rendering. The `icon_name` field in the database is a string like `"code-2"`, but Lucide exports components as PascalCase (`Code2`). I wrote a small normalizer in `DynamicIcon.tsx` that converts kebab-case to PascalCase and looks up the icon from the Lucide exports object. Added a fallback to `BookOpen` for any unrecognized names.

The other thing that bit me: `overflow: hidden` on the bento tiles was clipping the hover `scale(1.015)` — you'd see tiles getting slightly cut by their neighbors. Fixed by using `overflow: hidden` only on the inner content container, not the motion wrapper. Actually had to rethink the component structure a bit for this.

## Deployment

Deployed on Vercel. Add the three env vars from `.env.example` to your Vercel project settings under Environment Variables.

---

If you want to test it without setting up Supabase, just run `npm run dev` without a `.env.local` — it'll fall back to hardcoded demo data automatically.
