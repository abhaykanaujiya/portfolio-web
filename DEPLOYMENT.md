# Deployment Guide

This portfolio can be deployed to various platforms. Choose the one that best fits your needs.

## Prerequisites

- Node.js 18+ installed
- Git repository with your code

## Platform-Specific Deployment

### 1. Vercel (Recommended)

Vercel is the easiest platform to deploy Next.js applications.

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow the prompts to configure your project
```

**Environment Variables on Vercel:**
- Go to your project settings
- Add environment variables from `env.example`
- Redeploy if needed

### 2. Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build and deploy
npm run build
npm run export
netlify deploy --prod --dir=out
```

**Netlify Configuration:**
Create `netlify.toml`:
```toml
[build]
  command = "npm run build && npm run export"
  publish = "out"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### 3. GitHub Pages

```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts:
"deploy:github": "npm run build && npm run export && npx gh-pages -d out"

# Deploy
npm run deploy:github
```

**GitHub Pages Setup:**
1. Go to repository Settings > Pages
2. Set source to "Deploy from a branch"
3. Select `gh-pages` branch

### 4. AWS S3 + CloudFront

```bash
# Build static files
npm run build
npm run export

# Upload 'out' directory to S3
# Configure CloudFront distribution
# Update DNS records
```

### 5. Traditional Web Hosting

```bash
# Build static files
npm run build
npm run export

# Upload contents of 'out' directory to your web server
```

## Custom Domain Setup

### Vercel
1. Go to project settings
2. Add your domain in the "Domains" section
3. Configure DNS records as instructed

### Netlify
1. Go to site settings
2. Add custom domain
3. Configure DNS or use Netlify DNS

### GitHub Pages
1. Add CNAME file to `public` directory with your domain
2. Configure DNS CNAME record to point to `username.github.io`

## Performance Optimizations

### Image Optimization
- Add your images to `public` directory
- Use Next.js Image component for automatic optimization
- Consider using external image CDN

### SEO Improvements
- Update metadata in `app/layout.tsx`
- Add structured data
- Optimize meta descriptions
- Add social media preview images

### Analytics Setup
- Add Google Analytics ID to environment variables
- Install analytics tracking (Google Analytics, Plausible, etc.)

## Environment Variables

Copy `env.example` to `.env.local` and update values:

```bash
cp env.example .env.local
```

Common variables:
- `NEXT_PUBLIC_SITE_URL`: Your deployed site URL
- `NEXT_PUBLIC_GA_ID`: Google Analytics ID
- Contact form service credentials (EmailJS, Formspree, etc.)

## Post-Deployment Checklist

- [ ] Test all pages and functionality
- [ ] Verify mobile responsiveness
- [ ] Check page loading speeds
- [ ] Test contact form
- [ ] Verify SEO meta tags
- [ ] Set up analytics
- [ ] Configure custom domain
- [ ] Set up SSL certificate
- [ ] Test on different browsers
- [ ] Submit sitemap to search engines

## Troubleshooting

### Build Errors
- Check Node.js version (18+ required)
- Clear cache: `npm run clean`
- Delete node_modules and reinstall

### Deployment Issues
- Check environment variables
- Verify build output in `out` directory
- Check deployment logs
- Ensure all dependencies are installed

### Performance Issues
- Use Lighthouse for audit
- Optimize images
- Enable compression
- Use CDN for assets

## Support

If you encounter issues:
1. Check the deployment platform's documentation
2. Review build logs for errors
3. Test locally first: `npm run build && npm run start`
4. Check environment variables configuration

## Updates

To update your deployed site:
1. Make changes locally
2. Test with `npm run dev`
3. Commit and push to Git
4. Redeploy (automatic with most platforms)

For automatic deployments, most platforms support Git integration that triggers builds on push to main branch.