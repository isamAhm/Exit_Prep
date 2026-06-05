# Vercel Deployment Setup for Quizly

## Prerequisites
- A Vercel account (sign up at https://vercel.com)
- Vercel CLI installed: `npm i -g vercel`
- Your Supabase project already set up with the schema migrated

## Step 1: Install Dependencies
```bash
npm install
```

## Step 2: Configure Environment Variables in Vercel

### Option A: Via Vercel Dashboard
1. Go to your project on Vercel
2. Navigate to **Settings** → **Environment Variables**
3. Add the following variables for **Production, Preview, and Development**:

```
SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_PUBLISHABLE_KEY=your-anon-key
VITE_SUPABASE_PUBLISHABLE_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
VITE_SUPABASE_PROJECT_ID=your-project-id
```

### Option B: Via Vercel CLI
```bash
vercel env add SUPABASE_URL production
vercel env add VITE_SUPABASE_URL production
vercel env add SUPABASE_PUBLISHABLE_KEY production
vercel env add VITE_SUPABASE_PUBLISHABLE_KEY production
vercel env add SUPABASE_SERVICE_ROLE_KEY production
vercel env add VITE_SUPABASE_PROJECT_ID production
```

## Step 3: Deploy to Vercel

### First-time deployment:
```bash
vercel
```
Follow the prompts to link your project.

### Subsequent deployments:
```bash
# Deploy to preview
vercel

# Deploy to production
vercel --prod
```

## Step 4: Configure Supabase Auth Redirect URLs

After deployment, add your Vercel URLs to Supabase:

1. Go to your Supabase project dashboard
2. Navigate to **Authentication** → **URL Configuration**
3. Add these URLs to **Redirect URLs**:
   - `https://your-app.vercel.app` (production)
   - `https://your-app-*.vercel.app` (preview deployments)
   - `http://localhost:3000` (local development)

4. For Google OAuth, also update:
   - **Site URL**: `https://your-app.vercel.app`

## Step 5: Enable Google OAuth (if using)

In Supabase Dashboard:
1. Go to **Authentication** → **Providers**
2. Enable **Google** provider
3. Add your Google OAuth credentials:
   - Client ID
   - Client Secret
4. Get these from: https://console.cloud.google.com/apis/credentials

In Google Cloud Console:
1. Add authorized redirect URIs:
   - `https://your-project-id.supabase.co/auth/v1/callback`

## Build Configuration

The project uses:
- **Build Command**: `npm run build`
- **Output Directory**: `.output/public`
- **Framework**: TanStack Start (custom)
- **Node Version**: 18.x or higher

TanStack Start will automatically generate the correct Vercel serverless functions during build.

## Troubleshooting

### 404 NOT_FOUND Error After Deployment
If you see a 404 error with code `N07_FOUND` after deploying:

1. **Check Build Output**: Verify the build completed successfully in Vercel logs
2. **Rebuild and Redeploy**: 
   ```bash
   git add vercel.json nitro.config.ts
   git commit -m "Fix Vercel routing configuration"
   git push
   ```
3. **Clear Build Cache**: In Vercel dashboard, go to Settings → General → scroll to "Build & Development Settings" and toggle "Clear Build Cache"
4. **Verify Configuration**: Ensure `vercel.json` and `nitro.config.ts` are properly configured (files should be in your repo now)

The 404 error typically happens when Vercel doesn't understand how to route requests to your TanStack Start server. The `vercel.json` and updated `nitro.config.ts` files fix this.

### Build fails with "Module not found"
- Clear Vercel build cache and redeploy
- Ensure all dependencies are in `package.json`

### Auth not working
- Check that all environment variables are set in Vercel
- Verify redirect URLs in Supabase match your Vercel domain

### Database queries fail
- Verify `SUPABASE_SERVICE_ROLE_KEY` is set (server-side queries)
- Check RLS policies are correct in Supabase

### "Missing environment variable" errors
- Ensure both `VARNAME` and `VITE_VARNAME` versions are set
- Redeploy after adding new environment variables

## Local Development

```bash
# Copy environment template
cp .env.local.example .env.local

# Fill in your Supabase credentials in .env.local

# Run dev server
npm run dev
```

## Useful Commands

```bash
# Check deployment status
vercel ls

# View deployment logs
vercel logs

# Pull environment variables from Vercel to local
vercel env pull .env.local

# Remove a deployment
vercel rm [deployment-url]
```

## Production Checklist

Before going live:
- [ ] All environment variables set in Vercel
- [ ] Supabase redirect URLs include production domain
- [ ] Google OAuth credentials configured (if using)
- [ ] Database migrations run successfully
- [ ] Sample data seeded (optional)
- [ ] RLS policies tested with real users
- [ ] Error tracking integrated (optional)
- [ ] Custom domain configured (optional)

## Need Help?

- TanStack Start Docs: https://tanstack.com/start
- Vercel Docs: https://vercel.com/docs
- Supabase Docs: https://supabase.com/docs
