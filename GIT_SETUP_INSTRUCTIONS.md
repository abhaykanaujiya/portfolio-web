# 🚀 Git Repository Setup Instructions

Your portfolio code is now ready to be pushed to GitHub! Follow these steps:

## 📋 Step 1: Create GitHub Repository

1. **Go to GitHub**: Open [github.com](https://github.com) in your browser
2. **Sign in** to your GitHub account
3. **Click the "+" icon** in the top right corner
4. **Select "New repository"**
5. **Fill in the details**:
   - **Repository name**: `portfolio-web` or `abhay-portfolio`
   - **Description**: `Professional portfolio website built with Next.js, TypeScript, and Tailwind CSS`
   - **Visibility**: Choose `Public` (recommended for portfolio)
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. **Click "Create repository"**

## 📤 Step 2: Push Your Code

After creating the repository, GitHub will show you commands. Use these commands in your terminal:

### Option A: If you named your repo `portfolio-web`:
```bash
git branch -M main
git remote add origin https://github.com/abhaykanaujiya/portfolio-web.git
git push -u origin main
```

### Option B: If you named your repo `abhay-portfolio`:
```bash
git branch -M main
git remote add origin https://github.com/abhaykanaujiya/abhay-portfolio.git
git push -u origin main
```

### Option C: Use SSH (if you have SSH keys set up):
```bash
git branch -M main
git remote add origin git@github.com:abhaykanaujiya/portfolio-web.git
git push -u origin main
```

## 🔐 Authentication

If prompted for credentials:
- **Username**: Your GitHub username
- **Password**: Use a **Personal Access Token** (not your GitHub password)
  - Go to GitHub Settings → Developer settings → Personal access tokens
  - Generate a new token with `repo` permissions
  - Use this token as your password

## ✅ Verification

After pushing, you should see:
- All your files on GitHub
- Green checkmarks indicating successful upload
- Your commit message visible in the repository

## 🚀 Next Steps: Deployment

Once your code is on GitHub, you can deploy it:

### Vercel (Recommended):
1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "Import Project"
4. Select your portfolio repository
5. Deploy with default settings
6. Your portfolio will be live at `https://your-repo-name.vercel.app`

### Netlify:
1. Go to [netlify.com](https://netlify.com)
2. Sign in with GitHub
3. Click "New site from Git"
4. Select your repository
5. Build settings:
   - Build command: `npm run build && npm run export`
   - Publish directory: `out`
6. Deploy

## 📝 Current Status

✅ **Git initialized**  
✅ **Initial commit created** (30 files, 9,126+ lines)  
✅ **Ready to push to GitHub**  

Your portfolio includes:
- 🎨 Beautiful responsive design
- ⚡ Next.js 14 with TypeScript
- 🎭 Smooth animations
- 📱 Mobile-app feel
- 📄 Resume download
- 🌙 Dark/Light theme
- 📧 Contact form
- 🔍 SEO optimized

## 🆘 Need Help?

If you encounter any issues:
1. Check GitHub's documentation
2. Ensure you're using a Personal Access Token for authentication
3. Verify your repository name matches the commands above

Happy coding! 🎉
