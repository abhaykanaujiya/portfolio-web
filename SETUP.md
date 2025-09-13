# Portfolio Setup Guide

## Quick Start

1. **Update Node.js** (if needed):
   - Download and install Node.js 18+ from [nodejs.org](https://nodejs.org/)
   - Verify: `node --version` (should be 18+)

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Start Development Server**:
   ```bash
   npm run dev
   ```

4. **Open in Browser**:
   Visit [http://localhost:3000](http://localhost:3000)

## Customization

### 1. Personal Information

Update these files with your details:

**`app/layout.tsx`** - SEO and metadata:
```typescript
export const metadata: Metadata = {
  title: 'Your Name - Frontend Developer',
  description: 'Your professional description...',
  // ... update all metadata
}
```

**`components/Hero.tsx`** - Main introduction:
- Name and title
- Professional summary
- Contact links
- Social media URLs

**`components/About.tsx`** - About section:
- Professional story
- Key highlights
- Statistics

### 2. Work Experience

**`components/Experience.tsx`** - Update the `experiences` array:
```typescript
const experiences = [
  {
    company: 'Your Company',
    position: 'Your Position',
    duration: 'Start - End Date',
    // ... add your experience details
  }
]
```

### 3. Projects

**`components/Projects.tsx`** - Update the `projects` array:
```typescript
const projects = [
  {
    title: 'Your Project',
    description: 'Project description...',
    technologies: ['React', 'Node.js', '...'],
    // ... add your projects
  }
]
```

### 4. Skills

**`components/Skills.tsx`** - Update skill categories and levels:
```typescript
const skillCategories = {
  frontend: {
    skills: [
      { name: 'Your Skill', level: 95, description: 'Description...' }
    ]
  }
}
```

### 5. Contact Information

**`components/Contact.tsx`** and **`components/Footer.tsx`**:
- Email address
- Phone number
- Location
- Social media links

## Styling Customization

### Colors and Theme

**`tailwind.config.js`** - Update color scheme:
```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Your primary color palette
      }
    }
  }
}
```

**`app/globals.css`** - Custom styles and animations

### Typography

Update font in `app/layout.tsx`:
```typescript
const inter = Inter({ subsets: ['latin'] })
// Replace 'Inter' with your preferred font
```

## Adding Your Resume

1. Add your resume PDF to `public/resume.pdf`
2. Update the download link in `components/Hero.tsx` and `components/Contact.tsx`

## Adding Your Photos/Images

1. Add images to `public/` directory
2. Update image references in components
3. Consider optimizing images for web

## Contact Form Integration

The contact form currently uses a placeholder. Integrate with:

### EmailJS (Recommended)
```bash
npm install @emailjs/browser
```

Update `components/Contact.tsx` with your EmailJS credentials.

### Formspree
```typescript
// Update form action
<form action="https://formspree.io/f/your-form-id" method="POST">
```

### Custom API
Create API route in `app/api/contact/route.ts`

## Analytics Setup

### Google Analytics
1. Add GA ID to environment variables
2. Install analytics package:
   ```bash
   npm install @google-analytics/gtag
   ```

### Plausible (Privacy-friendly alternative)
Add script to `app/layout.tsx`

## SEO Optimization

1. **Update metadata** in `app/layout.tsx`
2. **Add structured data** for better search results
3. **Update sitemap.xml** with your domain
4. **Update robots.txt** with your domain

## Deployment

See `DEPLOYMENT.md` for detailed deployment instructions.

### Quick Deploy to Vercel
```bash
npm i -g vercel
vercel
```

## Development Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run linter
- `npm run type-check` - Type checking
- `npm run export` - Export static files

## Troubleshooting

### Common Issues

1. **Node.js Version**: Ensure Node.js 18+
2. **Dependencies**: Delete `node_modules` and run `npm install`
3. **Build Errors**: Run `npm run type-check` to find TypeScript errors
4. **Styling Issues**: Check Tailwind CSS configuration

### Performance Tips

1. **Images**: Optimize images before adding to `public/`
2. **Fonts**: Use web-optimized fonts
3. **Animations**: Test on slower devices
4. **Mobile**: Always test mobile responsiveness

## Getting Help

1. Check the `README.md` for general information
2. Review component files for customization examples
3. Check Next.js documentation for framework-specific questions
4. Review Tailwind CSS docs for styling questions

## Professional Tips

### Before Deploying
- [ ] Test on multiple devices and browsers
- [ ] Check all links work correctly
- [ ] Verify contact form functionality
- [ ] Optimize loading speeds
- [ ] Review for typos and grammar
- [ ] Test accessibility features

### Content Tips
- Use action verbs in project descriptions
- Quantify achievements with numbers
- Keep descriptions concise but informative
- Highlight technologies relevant to target roles
- Update regularly with new projects and skills

### Interview Preparation
- Be ready to explain any project in detail
- Know the technologies used in your portfolio
- Prepare to walk through your code structure
- Have live demos ready for important projects

This portfolio is designed to impress recruiters and showcase your professional development skills. The code quality, structure, and user experience demonstrate your ability to build production-ready applications.