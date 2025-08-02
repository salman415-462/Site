# 🚀 Deploying Your Portfolio to GitHub Pages

## Quick Setup for Front-End Only Deployment

Your portfolio is **front-end only** and ready for GitHub Pages! Follow these steps:

### Step 1: Prepare Files for GitHub

1. **Download these files from Replit:**
   - All files from the `client/` folder
   - The `.github/workflows/deploy.yml` file
   - `vite.config.github.ts`
   - `package.json`
   - `README.md`

2. **Create a new GitHub repository:**
   - Go to GitHub and create a new repository
   - Name it something like `my-portfolio` or `qa-portfolio`
   - Make it public (required for free GitHub Pages)

### Step 2: Setup Your Local Project

1. **Clone your repository:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   cd YOUR_REPO_NAME
   ```

2. **Copy the portfolio files:**
   - Copy all client files to the root of your repository
   - Copy the `.github` folder to enable automatic deployment

3. **Update package.json for GitHub Pages:**
   ```json
   {
     "name": "qa-portfolio",
     "version": "1.0.0",
     "type": "module",
     "scripts": {
       "dev": "vite",
       "build": "vite build --config vite.config.github.ts",
       "preview": "vite preview"
     },
     "dependencies": {
       "react": "^18.2.0",
       "react-dom": "^18.2.0",
       "@radix-ui/react-*": "latest versions",
       "lucide-react": "^0.263.1",
       "tailwindcss": "^3.3.0"
     }
   }
   ```

### Step 3: Deploy to GitHub Pages

1. **Push your code:**
   ```bash
   git add .
   git commit -m "Initial portfolio commit"
   git push origin main
   ```

2. **Enable GitHub Pages:**
   - Go to your repository on GitHub
   - Click "Settings" tab
   - Scroll to "Pages" section
   - Under "Source", select "GitHub Actions"

3. **Automatic deployment:**
   - The GitHub Action will automatically build and deploy your site
   - Your portfolio will be available at: `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME`

### Step 4: Custom Domain (Optional)

If you want a custom domain like `yourname.dev`:

1. **Buy a domain** from providers like Namecheap, GoDaddy, etc.
2. **Add CNAME file** to your repository root:
   ```
   your-domain.com
   ```
3. **Configure DNS** at your domain provider:
   - Add CNAME record pointing to `YOUR_USERNAME.github.io`

## 📁 Required File Structure

```
your-portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── src/
│   ├── components/
│   ├── pages/
│   ├── lib/
│   └── ...
├── public/
├── index.html
├── package.json
├── vite.config.github.ts
├── tailwind.config.ts
├── postcss.config.js
└── README.md
```

## 🔧 Customization Before Deploy

Update these with your information:

1. **Personal Details** in `src/pages/portfolio.tsx`:
   - Name, email, phone
   - Skills and experience levels
   - Project descriptions
   - Certification details

2. **SEO Settings** in `index.html`:
   - Title tag
   - Meta description
   - Open Graph tags

3. **Contact Links**:
   - LinkedIn URL
   - GitHub username
   - Email address

## ✅ Verification

After deployment:
1. Visit your GitHub Pages URL
2. Check all sections load properly
3. Test dark/light theme toggle
4. Verify responsive design on mobile
5. Test contact form (visual only - no backend)

## 🆘 Troubleshooting

**Build Fails?**
- Check that all dependencies are listed in package.json
- Ensure vite.config.github.ts is properly configured

**Site Not Loading?**
- Verify GitHub Pages is enabled in repository settings
- Check the Actions tab for build errors
- Ensure repository is public

**Styling Issues?**
- Make sure Tailwind CSS is properly configured
- Check that all CSS files are imported

---

Your portfolio is completely self-contained and doesn't need any backend servers. It's perfect for GitHub Pages hosting!