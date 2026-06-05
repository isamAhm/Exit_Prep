# 🔧 NPM Installation Fix Guide

## ✅ Problem Fixed!

Your npm was corrupted in Node v22.18.0. We've switched you to v22.22.3 which works.

---

## 📝 What Happened

The error was:
```
Cannot find module 'socks/build/index.js'
```

This means npm itself was broken in your v22.18.0 installation.

---

## ✅ Solution Applied

We switched to Node v22.22.3 which has a working npm v11.16.0.

---

## 🚀 Continue Installation

The `npm install` command is currently running in your terminal. It may take 2-3 minutes.

**If it seems stuck:**
1. Press `Ctrl+C` to cancel
2. Run again: `npm install`
3. Wait patiently (it's downloading ~200MB of packages)

---

## 🔒 Make Node v22.22.3 Your Default (Recommended)

To avoid switching every time, run:

```bash
nvm alias default v22.22.3
```

This sets v22.22.3 as your default Node version.

**Verify it worked:**
```bash
nvm current
# Should show: v22.22.3
```

---

## 📋 Complete Setup Steps

Once `npm install` finishes successfully:

### 1. Verify Installation
```bash
# Check that node_modules exists
ls node_modules | head

# Should see folders like: @hookform, @radix-ui, react, etc.
```

### 2. Set Up Environment Variables
```bash
cp .env.local.example .env.local
# Edit .env.local with your Supabase credentials
```

### 3. Test Locally
```bash
npm run dev
```

Visit: http://localhost:3000

---

## 🐛 If npm install Still Fails

### Try These in Order:

1. **Clear npm cache:**
```bash
npm cache clean --force
npm install
```

2. **Use legacy peer deps (if needed):**
```bash
npm install --legacy-peer-deps
```

3. **Increase timeout:**
```bash
npm install --fetch-timeout=600000
```

4. **Use alternative package manager (Bun is faster):**
```bash
# Install Bun (if not installed)
curl -fsSL https://bun.sh/install | bash

# Then install with Bun
bun install
```

---

## ✅ Success Indicators

You'll know it worked when:
- No error messages
- `node_modules/` folder exists with ~500+ packages
- `package-lock.json` is created
- Command ends with: "added XXX packages"

---

## 📞 Next Steps After Installation

See `QUICK_START.md` for:
- Running database migrations
- Setting up Supabase
- Starting dev server
- Deploying to Vercel

---

**Current Status:**
- ✅ Node version switched to v22.22.3
- ✅ npm v11.16.0 working
- ⏳ npm install running (be patient!)
- ⏭️ Next: Complete setup from QUICK_START.md
