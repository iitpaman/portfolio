# Aman Singh Rajput — Personal Portfolio

Modern, responsive, single-page developer portfolio built with **React**, **Vite**, and **Tailwind CSS**.

## Features
- Dark mode by default with a smooth **Light / Dark theme toggle** (persisted in `localStorage`)
- **Typing animation** for roles in the Hero section
- **Sticky navigation bar** with active-section highlighting and mobile drawer
- **Scroll reveal animations** powered by `IntersectionObserver`
- Categorized **Skills** progress chips, vertical **Experience** timeline, filterable **Projects** with detail modals, **Certifications**, **Education**, and a responsive **Contact** section
- Mobile-first layout with **Inter** & **Poppins** typography and blue/violet accents

## Folder Structure

```text
my portfollio/
├── public/
│   ├── projects/                     # Project card thumbnail images
│   │   ├── healthsync.png
│   │   └── scam-detector.png
│   ├── Aman.png                      # Profile photo
│   ├── Aman_Kumar_Singh_Resume.pdf   # Replace with your actual resume PDF
│   └── iitp.png                      # IIT Patna logo (Education section)
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Certifications.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Experience.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   ├── Reveal.jsx
│   │   ├── SectionHeading.jsx
│   │   └── Skills.jsx
│   ├── data/
│   │   └── portfolioData.js          # Central content file (edit links, projects, skills)
│   ├── hooks/
│   │   ├── useScrollReveal.js
│   │   └── useTypingEffect.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## Quick Customization

1. **GitHub Link & Personal Info**: Open `src/data/portfolioData.js` and replace `https://github.com/your-github-username` with your real GitHub URL.
2. **Projects**: Update `PROJECT_CATEGORIES` and `PROJECTS` in `src/data/portfolioData.js` to add or edit showcased projects.
3. **Resume PDF**: Replace `public/Aman_Kumar_Singh_Resume.pdf` with your latest resume PDF (keeping the same filename, or updating `resumeUrl` in `src/data/portfolioData.js`).
4. **Contact Form (Optional Backend)**: Currently the form prepares a `mailto:` email draft so it works with zero backend. To submit forms directly without opening an email app, create a free form on [Formspree](https://formspree.io) and `fetch()` POST to your endpoint in `src/components/Contact.jsx`.

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Free Deployment Options

### Option 1: Vercel (Easiest — Recommended)
1. Push this project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
3. Click **Add New Project** → select your portfolio repository.
4. Keep the default Vite settings (`Build Command: npm run build`, `Output Directory: dist`).
5. Click **Deploy**. Your site will be live at `https://your-project.vercel.app` with automatic updates on every `git push`.

### Option 2: GitHub Pages
1. Install `gh-pages` as a dev dependency:
   ```bash
   npm install --save-dev gh-pages
   ```
2. Add a `"deploy"` script to `package.json`:
   ```json
   "scripts": {
     "deploy": "gh-pages -d dist"
   }
   ```
   *(Note: `vite.config.js` already uses `base: './'`, so assets load properly on `https://<username>.github.io/<repo-name>/`.)*
3. Build and publish:
   ```bash
   npm run build
   npm run deploy
   ```
4. In your GitHub repo go to **Settings → Pages**, and ensure the source branch is set to `gh-pages`.
