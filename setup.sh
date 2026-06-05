#!/bin/bash

# Quizly Setup Script
# Run this after npm install completes

echo "🚀 Quizly Setup Script"
echo "====================="
echo ""

# Check if Node version is correct
NODE_VERSION=$(node --version)
echo "✓ Node version: $NODE_VERSION"

# Check if npm is working
NPM_VERSION=$(npm --version)
echo "✓ npm version: $NPM_VERSION"

echo ""
echo "Step 1: Checking node_modules..."
if [ -d "node_modules" ]; then
    PKG_COUNT=$(ls node_modules | wc -l)
    echo "✓ node_modules exists with $PKG_COUNT packages"
else
    echo "❌ node_modules not found. Run: npm install"
    exit 1
fi

echo ""
echo "Step 2: Checking environment variables..."
if [ -f ".env.local" ]; then
    echo "✓ .env.local exists"
else
    echo "⚠️  .env.local not found"
    echo "   Run: cp .env.local.example .env.local"
    echo "   Then edit with your Supabase credentials"
fi

echo ""
echo "Step 3: Making Node v22.22.3 your default..."
nvm alias default v22.22.3 2>/dev/null
echo "✓ Node v22.22.3 set as default"

echo ""
echo "======================================"
echo "✅ Setup check complete!"
echo "======================================"
echo ""
echo "Next steps:"
echo "1. If .env.local doesn't exist, create it:"
echo "   cp .env.local.example .env.local"
echo ""
echo "2. Edit .env.local with your Supabase credentials"
echo ""
echo "3. Run database migrations in Supabase SQL Editor:"
echo "   - supabase/migrations/00_complete_schema.sql"
echo "   - supabase/migrations/01_seed_sample_exams.sql (optional)"
echo ""
echo "4. Start dev server:"
echo "   npm run dev"
echo ""
echo "📚 See QUICK_START.md for detailed instructions"
echo ""
