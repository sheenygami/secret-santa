# 🎄 Secret Santa Web App

A beautiful, festive Secret Santa gift exchange application built with Next.js and Supabase.

## Features

- ✅ Public name drawing (no login required)
- ✅ Group-based draws (Baby Boomers/Gen X, Millennials/Gen Z, Gen Alpha)
- ✅ Restriction support (prevent someone from drawing specific people)
- ✅ Admin dashboard for managing participants and families
- ✅ Beautiful Christmas theme with snow animation
- ✅ Fully Responsive Design

## Tech Stack

- **Frontend:** Next.js 14 + React + TypeScript
- **Database:** Supabase (PostgreSQL)
- **Hosting:** Vercel
- **Styling:** Custom CSS with Christmas theme

## Local Development

1. Clone the repo
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.local.example` to `.env.local` and fill in your Supabase credentials
4. Run the dev server:
   ```bash
   npm run dev
   ```
5. Open http://localhost:3000

## Supabase Setup

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Once your project is ready, go to the **SQL Editor**
3. Open `supabase/schema.sql` from this repo and run it
4. Go to **Project Settings → API** and copy:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` API key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Add these to your `.env.local` file and to Vercel environment variables

## Deployment to Vercel

### Option 1: Vercel CLI (Recommended)

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```
2. Login:
   ```bash
   vercel login
   ```
3. Deploy:
   ```bash
   vercel --prod
   ```
4. Add environment variables in the Vercel dashboard:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### Option 2: Git Integration

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) and import your repo
3. Add the environment variables during setup
4. Deploy!

## Admin Login

- **Username:** `sheeny`
- **Password:** `sheeny123`

## File Structure

```
secret-santa-next/
├── app/
│   ├── page.tsx           # Landing page
│   ├── choose/page.tsx    # Step 1: Select group
│   ├── step2/page.tsx     # Step 2: Select name
│   ├── yey/page.tsx       # Result: Show giftee
│   ├── login/page.tsx     # Admin login
│   ├── dashboard/page.tsx # Admin dashboard
│   └── globals.css        # Christmas theme styles
├── components/
│   ├── Navbar.tsx         # Navigation
│   └── Snowflakes.tsx     # Snow animation
├── lib/
│   ├── supabase.ts        # Supabase client
│   └── db.ts              # Database helpers
├── supabase/
│   └── schema.sql         # Database schema
└── ...
```

## License

Made with ❤ for the holidays.
