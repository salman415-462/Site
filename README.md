# Muhammad Salman - QA Automation Engineer Portfolio

A modern, responsive portfolio website showcasing QA automation expertise, built with React, TypeScript, and Tailwind CSS.

## 🚀 Live Demo

Visit the live portfolio: [Your GitHub Pages URL will be here]

## 📋 Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Dark/Light Theme**: Toggle between themes with smooth transitions
- **Modern UI**: Clean, professional design with subtle animations
- **Comprehensive Sections**:
  - Hero section with introduction
  - About section with key strengths
  - Skills showcase with progress indicators
  - Featured projects with technology badges
  - Professional certifications
  - Education background
  - Contact form and social links

## 🛠️ Technologies Used

- **Frontend**: React 18, TypeScript
- **Styling**: Tailwind CSS, Shadcn/UI
- **Build Tool**: Vite
- **Deployment**: GitHub Pages
- **Icons**: Lucide React

## 📦 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/your-portfolio-repo.git
   cd your-portfolio-repo
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build:github
   ```

## 🚀 Deployment to GitHub Pages

### Option 1: Automatic Deployment (Recommended)

1. **Push your code to GitHub**
   ```bash
   git add .
   git commit -m "Initial portfolio commit"
   git push origin main
   ```

2. **Enable GitHub Pages**
   - Go to your repository settings
   - Scroll to "Pages" section
   - Set source to "GitHub Actions"
   - The workflow will automatically deploy your site

### Option 2: Manual Deployment

1. **Build the project**
   ```bash
   npm run build:github
   ```

2. **Deploy to gh-pages branch**
   ```bash
   npm install -g gh-pages
   gh-pages -d dist
   ```

3. **Configure GitHub Pages**
   - Go to repository Settings > Pages
   - Set source to "Deploy from a branch"
   - Select "gh-pages" branch

## 📝 Customization

### Personal Information
Update the following files with your information:

- `client/src/pages/portfolio.tsx` - Main content and data
- `client/index.html` - Page title and meta tags

### Adding Projects
Add new projects to the `projects` array in `portfolio.tsx`:

```typescript
const projects = [
  {
    title: "Your Project Name",
    description: "Project description...",
    technologies: ["Tech1", "Tech2", "Tech3"],
    impact: "Key achievement",
    type: "Project Type"
  },
  // Add more projects...
];
```

### Skills & Certifications
Update the `skills` array and certification cards in `portfolio.tsx` with your own expertise.

### Contact Information
Replace placeholder contact details in the Contact section with your actual information.

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🎨 Theme Customization

The theme can be customized in `client/src/index.css`:

- Light theme colors in `:root`
- Dark theme colors in `.dark`
- Custom component styles in `@layer components`

## 📄 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production (Replit)
- `npm run build:github` - Build for GitHub Pages
- `npm run preview` - Preview production build

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

## 📧 Contact

**Muhammad Salman**
- Email: muhammad.salman.qa@email.com
- LinkedIn: [Muhammad Salman](https://linkedin.com/in/muhammad-salman-qa)
- GitHub: [@muhammad-salman-qa](https://github.com/muhammad-salman-qa)

---

⭐ If you found this portfolio template helpful, please give it a star!# Site
