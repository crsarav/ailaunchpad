#!/bin/bash

# AILaunchpad Deployment Verification Script
# Run this before deploying to catch common issues

echo "🚀 AILaunchpad Pre-Deployment Checklist"
echo "========================================"
echo ""

# Check Node version
echo "✓ Checking Node.js version..."
NODE_VERSION=$(node -v)
echo "  Node: $NODE_VERSION"
if [[ $NODE_VERSION < "v18" ]]; then
    echo "  ⚠️  WARNING: Node 18+ recommended"
else
    echo "  ✅ Node version OK"
fi
echo ""

# Check if package.json exists
echo "✓ Checking project files..."
if [ -f "package.json" ]; then
    echo "  ✅ package.json found"
else
    echo "  ❌ package.json missing!"
    exit 1
fi

if [ -f "next.config.js" ]; then
    echo "  ✅ next.config.js found"
else
    echo "  ❌ next.config.js missing!"
    exit 1
fi

if [ -f "vercel.json" ]; then
    echo "  ✅ vercel.json found"
else
    echo "  ⚠️  vercel.json missing (optional)"
fi
echo ""

# Check dependencies
echo "✓ Checking dependencies..."
if [ -d "node_modules" ]; then
    echo "  ✅ node_modules exists"
else
    echo "  ⚠️  node_modules not found - run 'npm install'"
fi
echo ""

# Try to build
echo "✓ Testing build..."
npm run build > /dev/null 2>&1
if [ $? -eq 0 ]; then
    echo "  ✅ Build successful!"
else
    echo "  ❌ Build failed! Run 'npm run build' to see errors"
    exit 1
fi
echo ""

# Check for .env.example
echo "✓ Checking environment setup..."
if [ -f ".env.example" ]; then
    echo "  ✅ .env.example found"
    echo ""
    echo "  Remember to add these to Vercel:"
    echo "  --------------------------------"
    grep -v '^#' .env.example | grep -v '^$' | while read line; do
        echo "  • $line"
    done
else
    echo "  ⚠️  .env.example not found"
fi
echo ""

# Check for .gitignore
echo "✓ Checking .gitignore..."
if [ -f ".gitignore" ]; then
    echo "  ✅ .gitignore found"
    if grep -q ".env" .gitignore; then
        echo "  ✅ .env files ignored"
    else
        echo "  ⚠️  .env not in .gitignore!"
    fi
else
    echo "  ⚠️  .gitignore missing"
fi
echo ""

echo "========================================"
echo "✅ PRE-DEPLOYMENT CHECKS COMPLETE!"
echo ""
echo "Next steps:"
echo "1. Install Vercel CLI: npm install -g vercel"
echo "2. Login: vercel login"
echo "3. Deploy: vercel"
echo "4. Add environment variables in Vercel dashboard"
echo "5. Redeploy: vercel --prod"
echo ""
echo "🚀 Ready to launch!"
