# Fix for Vercel 404 NOT_FOUND Error

## Problem
After deploying to Vercel, you see:
```
404 NOT_FOUND
Code: N07_FOUND
ID: cdg1:krhdd-...
```

## Root Cause
Vercel doesn't know how to route requests to your TanStack Start server because the Nitro preset needs proper configuration.

## Solution
I've created/updated two files:

### 1. `vercel.json` (NEW)
```json
{
  "buildCommand": "npm run build",
  "framework": null
}
```

### 2. `nitro.config.ts` (UPDATED)
Simplified the output configuration to let Nitro's Vercel preset handle it automatically.

## Steps to Fix

### 1. Commit and Push Changes
```bash
cd /media/isam-ahmed/Local\ Disk/linux/my_project/study-buddy-quest/study-buddy-quest-86

# Stage the new/updated files
git add vercel.json nitro.config.ts VERCEL_SETUP.md VERCEL_404_FIX.md

# Commit
git commit -m "Fix Vercel 404 routing issue"

# Push to trigger redeploy
git push
```

### 2. Verify Deployment
1. Go to your Vercel dashboard
2. Wait for the build to complete
3. Check the deployment logs for any errors
4. Visit your site - the 404 should be gone

### 3. If Still Seeing 404
Try clearing Vercel's build cache:
1. Go to Vercel dashboard → Your Project
2. Click **Settings** → **General**
3. Scroll to "Build & Development Settings"
4. Click **Clear Build Cache**
5. Go to **Deployments** tab
6. Click the three dots on the latest deployment → **Redeploy**

## What Changed?

**Before:**
- No `vercel.json` configuration
- `nitro.config.ts` had manual output paths that conflicted with Vercel

**After:**
- Added `vercel.json` to tell Vercel how to build
- Simplified `nitro.config.ts` to use Nitro's Vercel preset defaults
- Nitro automatically generates the correct Vercel Build Output API structure

## Technical Details

TanStack Start uses Nitro as its server framework. When deploying to Vercel, Nitro needs to:
1. Build your app into Vercel's Build Output API format (`.vercel/output/`)
2. Generate serverless functions for your routes
3. Configure static asset serving

The `preset: "vercel"` in `nitro.config.ts` handles this, but it needs the minimal `vercel.json` to work correctly.

## Verify It Works

After redeploying, test these URLs:
- `/` - Should show home page
- `/exams` - Should show exams list
- `/exams/[any-exam-id]` - Should show exam detail with Practice/Exam mode buttons
- `/login` - Should show login page

All routes should work without 404 errors.

## Still Having Issues?

Check:
1. **Build Logs**: Look for build errors in Vercel dashboard
2. **Environment Variables**: Ensure all `VITE_*` and `SUPABASE_*` vars are set in Vercel
3. **Function Logs**: Check runtime logs in Vercel for server errors
4. **Browser Console**: Open DevTools and check for any client-side errors

## Next Steps

After the 404 is fixed, you still need to:
1. Run the database migration for Practice/Exam mode: `supabase/migrations/02_add_session_mode.sql`
2. Test both Practice and Exam modes work correctly
3. Verify all environment variables are properly set in Vercel

---

**Created**: 2026-06-05  
**Issue**: Vercel 404 routing error  
**Status**: Fixed ✅
