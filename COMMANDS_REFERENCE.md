# 💻 Command Reference - Copy & Paste

All commands you need for migration, setup, and deployment.

---

## 🔧 Initial Setup Commands

### 1. Clean Install Dependencies
```bash
# Remove old lock files and dependencies
rm -rf node_modules package-lock.json bun.lock

# Install fresh dependencies
npm install
```

### 2. Set Up Environment
```bash
# Copy environment template
cp .env.local.example .env.local

# Edit with your Supabase credentials
nano .env.local  # or use your preferred editor
# or
code .env.local  # if using VS Code
```

### 3. Start Development Server
```bash
npm run dev
```

---

## 🗄️ Supabase Commands

### Using Supabase CLI (Recommended)
```bash
# Install Supabase CLI (if not installed)
npm install -g supabase

# Login to Supabase
supabase login

# Link your project
supabase link --project-ref YOUR_PROJECT_ID

# Push migrations
supabase db push

# OR create a new migration
supabase migration new initial_schema

# Pull remote schema (if needed)
supabase db pull
```

### Manual SQL (Alternative)
```bash
# Go to Supabase Dashboard SQL Editor and run:
# 1. Copy contents of: supabase/migrations/00_complete_schema.sql
# 2. Paste and execute
# 3. Optionally run: supabase/migrations/01_seed_sample_exams.sql
```

---

## 🚀 Vercel Deployment Commands

### First-time Setup
```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy (will prompt to link project)
vercel

# Deploy to production
vercel --prod
```

### Subsequent Deployments
```bash
# Preview deployment (test branch)
vercel

# Production deployment
vercel --prod
```

### Environment Variables
```bash
# Pull environment variables from Vercel
vercel env pull .env.local

# Add a new environment variable
vercel env add SUPABASE_URL production
vercel env add VITE_SUPABASE_URL production
vercel env add SUPABASE_PUBLISHABLE_KEY production
vercel env add VITE_SUPABASE_PUBLISHABLE_KEY production
vercel env add SUPABASE_SERVICE_ROLE_KEY production
vercel env add VITE_SUPABASE_PROJECT_ID production

# List environment variables
vercel env ls

# Remove an environment variable
vercel env rm VARIABLE_NAME production
```

### Vercel Project Management
```bash
# List deployments
vercel ls

# View deployment logs
vercel logs

# View logs for specific deployment
vercel logs [deployment-url]

# Remove a deployment
vercel rm [deployment-url]

# Open project in browser
vercel open

# Check project info
vercel inspect
```

---

## 📦 Package Management

### NPM
```bash
# Install dependencies
npm install

# Add a new package
npm install package-name

# Add dev dependency
npm install --save-dev package-name

# Remove a package
npm uninstall package-name

# Update all packages
npm update

# Audit for vulnerabilities
npm audit

# Fix vulnerabilities
npm audit fix
```

### Alternative: Bun (faster)
```bash
# Install dependencies
bun install

# Add a package
bun add package-name

# Add dev dependency
bun add --dev package-name

# Remove a package
bun remove package-name

# Update all packages
bun update
```

---

## 🏗️ Build Commands

### Development
```bash
# Start dev server (port 3000)
npm run dev

# Start with different port
PORT=3001 npm run dev
```

### Production Build
```bash
# Build for production
npm run build

# Preview production build locally
npm run preview

# Build in development mode (with source maps)
npm run build:dev
```

---

## 🧹 Code Quality

### Linting
```bash
# Run ESLint
npm run lint

# Fix auto-fixable issues
npm run lint -- --fix
```

### Formatting
```bash
# Format code with Prettier
npm run format

# Check formatting without changing files
npx prettier --check .
```

### Type Checking
```bash
# Check TypeScript types
npx tsc --noEmit
```

---

## 🧪 Testing (if you add tests later)

```bash
# Run tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage
```

---

## 🗂️ Git Commands

### Basic Git Workflow
```bash
# Check status
git status

# Add files
git add .

# Commit changes
git commit -m "Your message here"

# Push to remote
git push origin main

# Pull latest changes
git pull origin main
```

### Branch Management
```bash
# Create new branch
git checkout -b feature/your-feature-name

# Switch branches
git checkout main

# List branches
git branch

# Delete branch
git branch -d branch-name

# Push branch to remote
git push -u origin feature/your-feature-name
```

### Vercel Auto-Deploy with Git
```bash
# Vercel auto-deploys when you push to main
git add .
git commit -m "Deploy to production"
git push origin main

# Preview deployments for feature branches
git checkout -b feature/new-feature
git add .
git commit -m "Add new feature"
git push origin feature/new-feature
# Vercel automatically creates preview deployment
```

---

## 🔄 Database Management

### Backup
```bash
# Using Supabase CLI
supabase db dump -f backup.sql

# Restore from backup
supabase db reset
```

### Reset Database (careful!)
```bash
# Reset to migrations state (WARNING: deletes all data)
supabase db reset

# Or manually in SQL Editor:
# DROP SCHEMA public CASCADE;
# CREATE SCHEMA public;
# Then re-run migrations
```

---

## 📊 Monitoring & Logs

### Vercel Logs
```bash
# View real-time logs
vercel logs --follow

# View logs from specific deployment
vercel logs [deployment-url]

# Filter logs
vercel logs --output json
```

### Supabase Logs
```bash
# View logs (requires Supabase CLI)
supabase logs

# View real-time logs
supabase logs --follow
```

---

## 🔍 Debugging

### Check Node Version
```bash
node --version
# Should be 18+
```

### Check Environment Variables
```bash
# List all env vars
printenv | grep SUPABASE

# Check specific variable
echo $SUPABASE_URL
```

### Clear Caches
```bash
# Clear npm cache
npm cache clean --force

# Clear Vercel build cache
vercel --force

# Clear Next.js/TanStack cache
rm -rf .tanstack .output
```

---

## 🆘 Troubleshooting Commands

### Fix Module Issues
```bash
# Clean reinstall
rm -rf node_modules package-lock.json
npm install

# Clear cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Fix Build Issues
```bash
# Remove build artifacts
rm -rf .output .tanstack dist

# Rebuild
npm run build
```

### Reset Everything (nuclear option)
```bash
# Remove all generated files
rm -rf node_modules package-lock.json bun.lock .output .tanstack dist

# Reinstall and rebuild
npm install
npm run build
```

---

## 📱 Quick Workflows

### Daily Development
```bash
git pull origin main
npm install  # if package.json changed
npm run dev
```

### Making Changes
```bash
git checkout -b feature/your-feature
# ... make changes ...
npm run lint
npm run format
git add .
git commit -m "Add: description of changes"
git push origin feature/your-feature
```

### Deploying Updates
```bash
git checkout main
git pull origin main
git merge feature/your-feature
npm run build  # test build locally
git push origin main  # auto-deploys via Vercel
```

### Quick Fix Production Issue
```bash
# Make fix on main branch
git checkout main
git pull
# ... fix code ...
git add .
git commit -m "Fix: description of fix"
git push origin main
vercel --prod  # force production deployment
```

---

## 🔐 Security Commands

### Generate Secrets
```bash
# Generate random secret (for future use)
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Or using openssl
openssl rand -hex 32
```

### Check for Vulnerabilities
```bash
# NPM audit
npm audit

# Fix vulnerabilities
npm audit fix

# Fix with breaking changes (careful!)
npm audit fix --force
```

---

## 📋 One-Liner Setups

### Complete Local Setup
```bash
git clone YOUR_REPO_URL && cd PROJECT_DIR && npm install && cp .env.local.example .env.local && echo "Now edit .env.local with your credentials, then run: npm run dev"
```

### Complete Deploy
```bash
npm run build && vercel --prod
```

### Fresh Start
```bash
rm -rf node_modules package-lock.json .output && npm install && npm run dev
```

---

## 🎯 Most Common Commands (Daily Use)

```bash
# Start development
npm run dev

# Commit changes
git add . && git commit -m "Your message" && git push

# Deploy to preview
vercel

# Deploy to production
vercel --prod

# View logs
vercel logs --follow

# Install new package
npm install package-name
```

---

**💡 Pro Tip**: Bookmark this file for quick reference!

**🔖 Quick Jump**: 
- Setup: [Initial Setup Commands](#-initial-setup-commands)
- Deploy: [Vercel Deployment Commands](#-vercel-deployment-commands)
- Database: [Database Management](#-database-management)
- Troubleshoot: [Troubleshooting Commands](#-troubleshooting-commands)
