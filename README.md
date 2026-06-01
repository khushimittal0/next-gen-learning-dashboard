<<<<<<< HEAD
# Aether Learn - Student Dashboard

A futuristic, dark-mode Student Dashboard prototype. This application is built as a submission for the Frontend Intern Challenge, showcasing Next.js server-side rendering, Supabase integration, Tailwind CSS v4 styling, and spring-physics animations via Framer Motion.

## 🚀 Key Features
- **Bento Grid Layout**: Responsive grid layout adapting to Mobile, Tablet, and Desktop.
- **Supabase Integration**: Live data fetched using Next.js Server Components.
- **Zero Layout Shifts**: Optimized loading skeletons (`loading.tsx`) that mirror bento card layouts perfectly, preventing any visual shifts on load.
- **Hardware-Accelerated Animations**: Hover states and page transitions utilize `transform` and `opacity` properties to avoid browser paint cycles.
- **Active Navigation Highlights**: Interactive Collapsible Sidebar with sliding highlights utilizing Framer Motion's shared layouts (`layoutId`).

---

## 🏗️ Architecture & Component Choices

### Server vs. Client Components
- **Server Components (RSC)**: 
  - `src/app/page.tsx`: Handles data fetching from Supabase securely on the server.
- **Client Components**: 
  - `src/components/Sidebar.tsx`: Manages interactive collapsible states, mobile tab highlights, and tooltip positions.
  - `src/components/HeroTile.tsx`: Controls the animated streak and level components.
  - `src/components/CourseTile.tsx`: Renders animated progress bars and styling details.
  - `src/components/ActivityTile.tsx`: Manages the contribution heat map, scroll states, and tooltip overlays.

### Error & Connection Fallback
If Supabase variables are not set or the connection fails, the dashboard gracefully catches the error and falls back to a high-fidelity static mock dataset. A notice is displayed in the header to inform developers of the connection status.

---

## 💾 Database Setup (Supabase)

Run the following SQL in your Supabase SQL Editor to create the table and seed initial rows:

```sql
create table courses (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  progress integer not null check (progress >= 0 and progress <= 100),
  icon_name text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table courses enable row level security;

-- Create policy for select
create policy "Allow public read access" on courses
  for select using (true);

-- Seed mock data
insert into courses (title, progress, icon_name) values
  ('Advanced React Patterns', 78, 'Atom'),
  ('Creative Coding with WebGL', 45, 'Sparkles'),
  ('Data Structures & Algorithms', 92, 'Binary'),
  ('Futuristic UI Design Systems', 60, 'Palette');
```

---

## ⚙️ Running Locally

### 1. Configure variables
Create a `.env.local` file in the root directory:
```bash
cp .env.example .env.local
```
Add your credentials:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 2. Start the project
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view it.
=======
# next-gen-learning-dashboard
>>>>>>> b39e93ed305c48ac426e49731579126ba673bdaa
