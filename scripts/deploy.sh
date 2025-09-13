#!/bin/bash

# Portfolio Deployment Script
echo "🚀 Starting portfolio deployment..."

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Run type check
echo "🔍 Running type check..."
npm run type-check || npx tsc --noEmit

# Run linting
echo "🧹 Running linter..."
npm run lint

# Build the project
echo "🏗️ Building project..."
npm run build

# Export static files (for static hosting)
echo "📤 Exporting static files..."
npm run export

echo "✅ Deployment ready! Files are in the 'out' directory."
echo "📁 Deploy the 'out' directory to your hosting provider."

# Optional: Deploy to specific platforms
# Uncomment the relevant section for your hosting provider

# GitHub Pages
# echo "🌐 Deploying to GitHub Pages..."
# gh-pages -d out

# Netlify
# echo "🌐 Deploying to Netlify..."
# netlify deploy --prod --dir=out

# Vercel
# echo "🌐 Deploying to Vercel..."
# vercel --prod

echo "🎉 Deployment complete!"