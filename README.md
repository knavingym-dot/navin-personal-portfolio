# K. Navin — Personal Portfolio Website

Personal portfolio website for **K. Navin**, Aspiring AI & Machine Learning Engineer and II Year AI & ML student at Dhanalakshmi College of Engineering, India.

## Project Structure

```text
├── index.html                          # SEO metadata, OpenGraph tags, Google Fonts
├── public/
│   ├── assets/aistudio/                # Profile portrait image
│   ├── certificates/                   # Place your 7 original certificate scans here
│   └── resume/                         # Place K_Navin_Resume.pdf here
├── src/
│   ├── assets/images/                  # Generated project preview visual
│   ├── components/
│   │   ├── Navbar.tsx                  # Responsive top navigation & mobile drawer
│   │   ├── HeroSection.tsx             # Split hero, typing roles, verified metrics
│   │   ├── NeuralCanvas.tsx            # Interactive neural-node canvas background
│   │   ├── AboutAndSkillsSection.tsx   # Editorial bio & categorized technical skills
│   │   ├── ProjectsSection.tsx         # Custom Poster Generator + upcoming slots
│   │   ├── CertificationsSection.tsx   # Filterable certificate gallery
│   │   ├── CertificateModal.tsx        # Lightbox modal + local image attachment
│   │   ├── ExperienceEducationSection.tsx # Internship & academic background
│   │   ├── ContactAndFooterSection.tsx # Validated contact form & footer
│   │   └── ResumeModal.tsx             # Resume summary & PDF attachment/download
│   ├── data/
│   │   └── portfolioData.ts            # Central editable profile, links, skills, certs
│   ├── App.tsx                         # Main application composition
│   ├── index.css                       # Tailwind v4 theme, typography, glass styles
│   └── main.tsx                        # React mount entry point
├── package.json
└── vite.config.ts
```

## Customizing Your Details

All personal details, editable placeholders, project links, and certificate paths live in `src/data/portfolioData.ts`:

1. **Contact & Social Links**: Update `CONTACT_CONFIG` with your real email, LinkedIn URL, and GitHub URL (set `emailConfigured: true` once updated).
2. **Project Links & Stack**: Update `githubUrl`, `liveDemoUrl`, and `technologies` in `PROJECTS`.
3. **Resume PDF**: Place your PDF at `public/resume/K_Navin_Resume.pdf` and set `resumeUrl: '/resume/K_Navin_Resume.pdf'` in `PORTFOLIO_PROFILE`.
4. **Original Certificate Images**: Place your unmodified certificate scans in `public/certificates/` using these filenames (or attach them directly inside the **View Certificate** modal in your browser):
   - `pals-ibm-reliable-ai.jpg`
   - `creator-space-lab-internship.jpg`
   - `microsoft-copilot-agents.jpg`
   - `microsoft-get-started-copilot.jpg`
   - `codechef-python.jpg`
   - `codechef-cpp.jpg`
   - `pearson-mepro-level-10.jpg`

## Running Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

To create an optimized production build:

```bash
npm run build
npm run preview
```

## Deploying

### Option 1: Vercel
1. Push this repository to GitHub.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Keep the default **Vite** preset (`Build Command: npm run build`, `Output Directory: dist`).
4. Click **Deploy**.

### Option 2: GitHub Pages
1. In `vite.config.ts`, set `base: '/your-repo-name/'` (if deploying to a project subpath).
2. Run `npm run build` and deploy the generated `dist/` folder via GitHub Actions or `gh-pages`.
