# Rohith Holidays - Travel Agency Website

A travel agency website built with Next.js 16, TypeScript, Tailwind CSS 4, and Supabase.

## Features

### Public Site (No Login Required)
- **Home Page**: Hero section, featured trips, highlights, why choose us, testimonials
- **Trips Listing**: Responsive grid with filtering
- **Trip Detail**: Photo carousel, day-by-day itinerary, inclusions/exclusions, pack list, sticky booking bar
- **Gallery**: Masonry grid with lightbox, video embeds (YouTube/Instagram), trip filtering
- **About & Contact**: Company info, team, contact form

### Admin Dashboard (Email/Password Auth)
- **Trip Management**: Create/edit/delete trips with full details
- **Photo Upload**: Drag-and-drop, client-side compression (1600px WebP), cover photo selection, reordering
- **Video Links**: Add YouTube/Instagram URLs per trip
- **Mark as Completed**: Move trips to gallery
- **Bookings Table**: View enquiries with CSV export
- **Settings**: Agency details, WhatsApp template, social links, currency

### Booking Flow
- Modal with name, phone, seats validation
- WhatsApp integration via `wa.me` links
- Template stored in database with placeholders
- Single `lib/whatsapp.ts` function for easy API swap

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Database/Backend**: Supabase (PostgreSQL, Storage, Auth)
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Zod
- **Deployment**: Vercel (free tier compatible)

## Getting Started

### Prerequisites

- Node.js 20.9+
- npm or yarn
- Supabase account
- Vercel account (for deployment)

### 1. Clone and Install

```bash
cd rohith-holidays
npm install
```

### 2. Set Up Supabase

1. Create a new Supabase project at [supabase.com](https://supabase.com)
2. Go to SQL Editor and run the migrations in order:
   - `supabase/migrations/001_initial_schema.sql`
   - `supabase/migrations/002_rls_policies.sql`
   - `supabase/migrations/003_storage_buckets.sql`
   - `supabase/migrations/004_seed_data.sql`
   - `supabase/migrations/005_trip_insert_policy.sql`
   - `supabase/migrations/006_comprehensive_rls_policies.sql`
   - `supabase/migrations/007_hero_video_uploads.sql`
   - `supabase/migrations/008_hero_video_timestamps.sql`
   - `supabase/migrations/009_increase_hero_video_upload_limit.sql`
   - `supabase/migrations/010_set_hero_video_upload_limit_1gb.sql`
   - `supabase/migrations/011_ensure_hero_video_storage.sql`
   For an existing Supabase project that already ran the earlier migrations, run any missing migration files in order. In particular, run migrations `006` through `011` in the Supabase SQL Editor to configure homepage video uploads, trimming, storage policies, and the 1 GiB bucket limit. The Supabase project-wide upload limit must also permit 1 GiB.
3. Enable Email/Password auth in Authentication → Providers
4. Create storage buckets: `trip-photos`, `hero-images`, and `hero-videos` (public). Migration 007 creates the `hero-videos` bucket and its policies.
5. Create an admin user: Authentication → Users → Invite User (use your email)

### 3. Configure Environment Variables

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

Required variables:
- `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Supabase anon key (Project Settings → API)
- `NEXT_PUBLIC_SITE_URL` - Your deployed URL (e.g., `https://your-app.vercel.app`)
- `ADMIN_EMAIL` - Admin email for login

### 4. Add Logo

Place your logo file as `public/logo.webp` (square, recommended 500x500px+)

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 6. Access Admin

Go to `/admin/login` and sign in with your admin email.

## Project Structure

```
rohith-holidays/
├── public/                 # Static assets
├── src/
│   ├── app/               # Next.js App Router pages
│   │   ├── (public)/      # Public pages (no auth)
│   │   ├── (admin)/       # Admin pages (auth required)
│   │   └── api/           # API routes
│   ├── components/        # React components
│   │   ├── ui/            # Base UI components
│   │   ├── layout/        # Layout components
│   │   ├── home/          # Home page sections
│   │   ├── trips/         # Trip components
│   │   ├── gallery/       # Gallery components
│   │   ├── admin/         # Admin components
│   │   └── forms/         # Form components
│   ├── lib/               # Utilities & configurations
│   │   ├── supabase/      # Supabase clients
│   │   └── whatsapp.ts    # WhatsApp integration
│   ├── hooks/             # Custom React hooks
│   ├── types/             # TypeScript types
│   └── styles/            # Global styles
├── supabase/
│   ├── migrations/        # SQL migrations
│   └── seed.ts            # Seed script
└── README.md
```

## Key Implementation Details

### Image Optimization
- Client-side compression before upload (max 1600px, WebP, 80% quality)
- Next.js Image component with blur placeholders
- Supabase Storage with public buckets

### WhatsApp Integration
- Single function in `lib/whatsapp.ts`
- Template with placeholders stored in database
- Easy to swap for WhatsApp Business Cloud API

### Security
- Row Level Security on all tables
- Public read access for trips, photos, videos, public settings
- Public insert only for bookings
- Admin-only write access via Supabase Auth
- Middleware protects all `/admin` routes

### Performance
- Next.js Image optimization (AVIF/WebP)
- Lazy loading for images
- Code splitting via App Router
- Static generation where possible

### Accessibility
- Semantic HTML
- ARIA labels and roles
- Focus management
- Color contrast compliance
- Reduced motion support

## Deployment to Vercel

1. Push the repository to GitHub.
2. Import it into Vercel and set **Root Directory** to `rohith-holidays`.
3. Use the Next.js framework preset, Node.js 20.9 or newer, and add the environment variables below.
4. Deploy. Vercel installs from `package-lock.json` with `npm ci` and builds with `npm run build`.

### Vercel Environment Variables
Add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SITE_URL`, and `ADMIN_EMAIL` to Vercel project settings for Production and Preview as needed. Set `NEXT_PUBLIC_SITE_URL` to the deployed domain for each environment. This project does not use a Supabase service-role key.

## Deployment to Cloudflare Workers

This is a full-stack Next.js app, so deploy it to **Workers**, not as a static Cloudflare Pages site. The Cloudflare setup uses vinext and keeps the regular Next.js development commands available.

For a GitHub repository where this app lives in the `rohith-holidays` subfolder, set the Workers build **Root directory** to `rohith-holidays`, the **Build command** to `npm run build:vinext`, and the **Deploy command** to `npm run deploy:vinext`. Do not use `npx wrangler deploy` as the deploy command.

Before deploying, set the variables from `.env.example` in Cloudflare: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SITE_URL`, and `ADMIN_EMAIL`.

To deploy from a terminal, run `npm run build:vinext`, then `npm run deploy:vinext`. The first deployment requires Cloudflare authentication with `npx cf auth login`.

## Customization

### Colors and type
Edit the `@theme` tokens in `src/app/globals.css` and `src/app/(admin)/globals.css` to customize colors, type, spacing, and shadows.

### Fonts
The site uses system font stacks so production builds do not depend on a live Google Fonts connection. Update the `--font-sans` and `--font-heading` theme tokens in the global CSS files to change them.

### WhatsApp Template
Edit the `whatsapp_template` setting in Admin → Settings or directly in the database.

## License

MIT License - feel free to use for your own travel agency!

## Support

For issues or questions, please open a GitHub issue.
