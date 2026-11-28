# MUST Earth Science Club Website

A responsive React and Supabase website for the Malawi University of Science and Technology Earth Science Club.

## Features

- Responsive public pages for the club, activities, events, projects, gallery, resources, membership and contact
- Search and category filters
- Gallery lightbox
- Membership and contact submissions
- Supabase authentication and role-based administration
- Row Level Security migration and private/public storage buckets
- Demo mode that stores membership and contact submissions in local browser storage when Supabase is not configured

## Run locally

```powershell
npm install
npm run dev
```

Open the address printed by Vite, usually `http://localhost:5173`.

## Configure Supabase

1. Create a Supabase project.
2. Copy `.env.example` to `.env`.
3. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
4. In Supabase SQL Editor, run `supabase/migrations/001_initial.sql`.
5. Restart `npm run dev`.

## Create the first administrator

1. Create a user in Supabase Authentication.
2. Run this in the Supabase SQL Editor, replacing the UUID:

```sql
insert into public.profiles (id, full_name, role)
values ('USER_AUTH_UUID', 'Club Administrator', 'administrator')
on conflict (id) do update set role = 'administrator';
```

3. Sign in at `/admin` with the user's email and password.
4. Never place the Supabase service-role key in frontend code or environment variables.

## Storage

The migration creates:

- `club-media`: public images and posters
- `club-resources`: private documents and PDFs

Add storage policies for authenticated administrator uploads in the Supabase Storage policy editor. Resource downloads require a signed URL or an appropriately restricted public policy.

## Replace placeholder content

- Club history and executive biographies in `src/App.jsx`
- Club data in `src/data.js`
- External photographs use Unsplash URLs and can be replaced with official club images
- Contact details and social media links in `src/App.jsx`

## Build

```powershell
npm run build
npm run preview
```

The `dist` directory can be deployed to Netlify, Vercel or another static host. Configure SPA rewrites to `index.html`.
