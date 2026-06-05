# 🚀 Quick Start Guide - Quizly (Self-hosted)

## Prerequisites
- Node.js 18+ installed
- A Supabase account and project
- A Vercel account (for deployment)

---

## 🎯 Get Running in 5 Minutes

### 1. Install Dependencies (1 min)
```bash
npm install
```

### 2. Set Up Supabase (2 min)

**Create your Supabase project:**
1. Go to https://supabase.com/dashboard
2. Create a new project
3. Wait for database to initialize (~2 minutes)

**Run the migration:**
1. Go to SQL Editor in your Supabase dashboard
2. Click "New Query"
3. Copy/paste contents of `supabase/migrations/00_complete_schema.sql`
4. Click "Run"
5. Optionally run `01_seed_sample_exams.sql` for sample data

### 3. Configure Environment (1 min)

**Get your Supabase credentials:**
- Go to Project Settings → API
- Copy the URL and keys

**Set up local environment:**
```bash
# Copy template
cp .env.local.example .env.local

# Edit .env.local and fill in:
# - SUPABASE_URL (from Supabase dashboard)
# - SUPABASE_PUBLISHABLE_KEY (the "anon public" key)
# - SUPABASE_SERVICE_ROLE_KEY (the "service_role" key)
# - VITE_* versions of the above
```

### 4. Run Locally (30 sec)
```bash
npm run dev
```

Visit http://localhost:3000 🎉

---

## 🌐 Deploy to Vercel (5 minutes)

### Quick Deploy
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Add Environment Variables in Vercel
1. Go to your Vercel project dashboard
2. Settings → Environment Variables
3. Add all 6 variables from your `.env.local`
4. Select "Production, Preview, and Development"

### Configure Supabase Redirect URLs
1. In Supabase: Authentication → URL Configuration
2. Add your Vercel URL to "Redirect URLs":
   - `https://your-app.vercel.app`
   - `https://your-app-*.vercel.app` (for preview deploys)

---

## 🔐 Enable Google OAuth (Optional)

### In Google Cloud Console
1. Go to https://console.cloud.google.com/apis/credentials
2. Create OAuth 2.0 Client ID
3. Add authorized redirect URI:
   ```
   https://your-supabase-project.supabase.co/auth/v1/callback
   ```
4. Copy Client ID and Client Secret

### In Supabase
1. Authentication → Providers
2. Enable Google
3. Paste Client ID and Client Secret
4. Save

---

## ✅ Quick Test Checklist

- [ ] App loads locally
- [ ] Can sign up with email
- [ ] Can sign in
- [ ] Can view exams
- [ ] Can take a quiz
- [ ] Can view results
- [ ] App deployed to Vercel
- [ ] Production auth works

---

## 📁 Project Structure

```
study-buddy-quest-86/
├── src/
│   ├── routes/           # TanStack Start routes
│   ├── components/       # React components
│   ├── lib/             # Auth context, utilities
│   └── integrations/    # Supabase clients
├── supabase/
│   └── migrations/      # Database schema
├── .env.local           # Local environment (you create this)
├── .env.local.example   # Template
└── MIGRATION_COMPLETE.md # Full migration details
```

---

## 🆘 Need Help?

**Common Issues:**

1. **"Missing environment variables"**
   - Check `.env.local` exists
   - Restart dev server after creating it

2. **"relation does not exist"**
   - Run the migration SQL in Supabase

3. **Auth not working**
   - Check redirect URLs in Supabase
   - Verify all env vars are set

4. **Build fails on Vercel**
   - Add env vars in Vercel dashboard
   - Check Vercel function logs

**Full Documentation:**
- See `MIGRATION_COMPLETE.md` for complete details
- See `VERCEL_SETUP.md` for deployment help

---

## 🎓 What You Built

A full-stack quiz application with:
- ✅ User authentication (email + Google OAuth)
- ✅ Postgres database with RLS
- ✅ Multiple exams with questions
- ✅ Session tracking and scoring
- ✅ Responsive UI with Tailwind
- ✅ Server-side rendering with TanStack Start
- ✅ Deployed on Vercel

**Tech Stack:**
- Frontend: React 19 + TanStack Start
- Backend: Supabase (Postgres + Auth)
- Styling: Tailwind CSS 4
- Deployment: Vercel
- UI Components: Radix UI

---

**Ready to build something amazing? Start coding! 🚀**
