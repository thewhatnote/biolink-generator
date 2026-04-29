# BioLink Generator

A free link-in-bio page builder like linktr.ee and bio.link, built with Next.js 16, React 19, TypeScript, and Supabase.

## Features

- 🎨 **10 Themes** - 5 free + 5 premium themes
- 📊 **Analytics** - Track clicks and views
- 📱 **QR Codes** - Auto-generated QR codes
- 🔗 **Link Management** - Add, edit, reorder, delete links
- 🔐 **Magic Link Auth** - Passwordless email authentication
- ⚡ **Fast & Light** - Built with Next.js 16 App Router

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4
- Supabase (Auth + Database)
- Vercel deployment

## Getting Started

### 1. Clone and Install

```bash
cd biolink-generator
npm install
```

### 2. Set up Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Go to SQL Editor and run the schema below
3. Get your project URL and anon key from Settings > API
4. Copy `.env.local.example` to `.env.local` and fill in the values

### 3. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Supabase Database Schema

Run this SQL in your Supabase SQL Editor:

```sql
-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Profiles table (extends Supabase Auth users)
create table profiles (
  id uuid references auth.users primary key,
  username text unique not null,
  display_name text,
  bio text,
  avatar_url text,
  theme text default 'minimal',
  custom_url text,
  created_at timestamp default now()
);

-- Links table
create table links (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  title text not null,
  url text not null,
  icon text,
  position integer default 0,
  clicks integer default 0,
  created_at timestamp default now()
);

-- Link analytics table
create table link_analytics (
  id uuid primary key default gen_random_uuid(),
  link_id uuid references links(id) on delete cascade,
  clicked_at timestamp default now(),
  ip_address text,
  user_agent text,
  referrer text,
  location jsonb
);

-- Themes table
create table themes (
  id text primary key,
  name text,
  css text,
  is_premium boolean default false
);

-- Row Level Security (RLS) Policies
alter table profiles enable row level security;
alter table links enable row level security;
alter table link_analytics enable row level security;

-- Profiles: Users can read their own profile, public can read by username
create policy "Users can view own profile" on profiles for select using (auth.uid() = id);
create policy "Public can view profiles" on profiles for select using (true);
create policy "Users can update own profile" on profiles for update using (auth.uid() = id);
create policy "Users can insert own profile" on profiles for insert with check (auth.uid() = id);

-- Links: Users manage their own links
create policy "Users can view own links" on links for select using (auth.uid() = user_id);
create policy "Public can view all links" on links for select using (true);
create policy "Users can insert own links" on links for insert with check (auth.uid() = user_id);
create policy "Users can update own links" on links for update using (auth.uid() = user_id);
create policy "Users can delete own links" on links for delete using (auth.uid() = user_id);

-- Analytics: Users view their own analytics
create policy "Users can view own analytics" on link_analytics for select using (
  exists (select 1 from links where links.id = link_analytics.link_id and links.user_id = auth.uid())
);

-- Storage bucket for avatars (optional)
insert into storage.buckets (id, name, public) values ('avatars', 'avatars', true);

create policy "Anyone can upload avatars" on storage.objects for insert with check (bucket_id = 'avatars');
create policy "Anyone can view avatars" on storage.objects for select using (bucket_id = 'avatars');
```

## Environment Variables

Create a `.env.local` file with:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Deployment to Vercel

1. Push to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

## Project Structure

```
biolink-generator/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Landing page
│   ├── login/              # Login page
│   ├── dashboard/          # Protected dashboard
│   │   ├── page.tsx        # Dashboard home
│   │   ├── profile/        # Profile editor
│   │   ├── links/          # Link manager
│   │   ├── themes/         # Theme selector
│   │   └── analytics/      # Analytics view
│   ├── u/[username]/       # Public profile page
│   └── api/                # API routes
├── components/             # React components
├── lib/                    # Utilities
├── types/                  # TypeScript types
└── package.json
```

## SEO Keywords

- link in bio
- bio link maker
- linktree alternative
- link in bio tool

## Pricing

- **Free**: 5 links, 5 themes, basic analytics
- **Pro ($5/mo)**: Unlimited links, all themes, advanced analytics, custom domain

## TODO

- [x] Landing page
- [x] Magic link authentication
- [x] Profile editor
- [x] Link management (CRUD + reorder)
- [x] Public profile page
- [x] Theme selector
- [x] QR code generation
- [x] Analytics dashboard
- [ ] Payment integration for Pro tier
- [ ] Custom domain support
- [ ] Drag-and-drop link reordering