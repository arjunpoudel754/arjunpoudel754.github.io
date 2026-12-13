# Soe Myint — Developer Portfolio

A modern, dark-themed developer portfolio built with **React**, **Vite**, and **Tailwind CSS v4**. It showcases your bio, technical and soft skills, spoken languages, scroll-animated achievements timeline, interactive project showcase, long-term vision, contact form, and an in-browser PDF resume viewer and downloader.

---

## Tech Stack

- **Framework:** React 19 + Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) with custom theme tokens in `src/index.css`
- **Icons:** `@dev.icons/react` for technology stack icons and Google Material Symbols Outlined
- **Resume Viewer:** `pdfjs-dist` (renders `public/SoeMyint_Resume.pdf` directly onto high-DPI `<canvas>` pages inside the modal so browsers never block the inline preview)

---

## Project Structure

```text
.
├── index.html                  # HTML entry point, page title, SEO meta tags, Google Fonts
├── package.json                # Dependencies and npm scripts
├── vite.config.ts              # Vite + React + Tailwind configuration
├── public/                     # Static assets served from root "/"
│   ├── portrait.png            # Hero portrait image
│   ├── SmartInterestX.png      # Project thumbnail
│   ├── OfficeEase.png          # Project thumbnail
│   ├── portfolio_thumbnail.png # Project thumbnail
│   └── SoeMyint_Resume.pdf     # Uploaded resume PDF used by View/Download buttons
└── src/
    ├── main.jsx                # React app mount
    ├── App.jsx                 # Page layout, scroll observers, and modal state
    ├── index.css               # Tailwind v4 @theme colors, fonts, and keyframe animations
    ├── data/
    │   └── portfolioData.js    # Central file for all portfolio text, links, projects & assets
    ├── utils/
    │   └── resumePdf.js        # Helper for programmatic resume download
    └── components/
        ├── Navbar.jsx          # Top navigation bar and mobile menu
        ├── HeroSection.jsx     # Intro, typing role animation, portrait, CV buttons & stats
        ├── AboutSection.jsx    # Bio, personal details & animated language proficiency bars
        ├── SkillsSection.jsx   # Technical skills & soft skills cards
        ├── SkillIcon.jsx       # Maps skill names to @dev.icons/react icons
        ├── AchievementsSection.jsx # Scroll-linked cyan tracing beam timeline
        ├── ProjectsSection.jsx # Orbital desktop showcase & mobile project carousel
        ├── VisionSection.jsx   # 5 / 10 / 20-year & retirement vision milestones
        ├── ContactSection.jsx  # Social links, Resume card & mailto contact form
        ├── Footer.jsx          # Footer & Back-to-Top button
        ├── Modals.jsx          # Project detail modal & PDF canvas Resume modal
        └── PortfolioImage.jsx  # Image component with graceful fallback
```

---

## How the Project Runs

This is a **client-side single-page application (SPA)** powered by Vite. It does not require a backend server, database, or API keys to run.

### Available Scripts

| Command | What it does |
| --- | --- |
| `npm install` | Installs all project dependencies from `package.json`. |
| `npm run dev` | Starts the local Vite development server on `http://localhost:3000`. |
| `npm run build` | Compiles and bundles the production site into the `dist/` folder. |
| `npm run preview` | Serves the built `dist/` folder locally to test the production bundle. |
| `npm run lint` | Runs TypeScript checks (`tsc --noEmit`). |

---

## How to Export and Run in VS Code

### 1. Export the Project
- **Download ZIP:** Export/download the project files as a `.zip` archive from the toolbar/menu, then extract the folder anywhere on your computer (for example, `Documents/portfolio`).
- **Or via GitHub:** If you pushed/synced the project to GitHub, clone it locally:
  ```bash
  git clone <your-repo-url>
  cd <your-project-folder>
  ```

### 2. Prerequisites
Make sure you have:
- **[Node.js](https://nodejs.org/)** (v18 LTS or v20+ LTS recommended — includes `npm`)
- **[Visual Studio Code](https://code.visualstudio.com/)**

Verify Node and npm are installed by running:
```bash
node -v
npm -v
```

### 3. Open & Run in VS Code
1. Open **VS Code**.
2. Click **File -> Open Folder...** and select your extracted/cloned project folder.
3. Open the integrated terminal in VS Code via **Terminal -> New Terminal** (or press `` Ctrl + ` `` on Windows/Linux, `` Cmd + ` `` on macOS).
4. Install dependencies (first time only):
   ```bash
   npm install
   ```
5. Start the development server:
   ```bash
   npm run dev
   ```
6. Ctrl+Click (or Cmd+Click on macOS) the local URL printed in the terminal — typically **`http://localhost:3000`** — to open the site in your browser.
7. Whenever you edit and save a file in VS Code, Hot Module Replacement (HMR) will automatically update the browser preview.

### Recommended VS Code Extensions
- **Tailwind CSS IntelliSense** (`bradlc.vscode-tailwindcss`) — autocomplete and hover previews for Tailwind classes.
- **ESLint** (`dbaeumer.vscode-eslint`) or **Prettier** (`esbenp.prettier-vscode`) — code formatting and linting.

---

## How to Make Changes

### Update Text, Projects, Skills, Links, and Stats
Open **`src/data/portfolioData.js`**. Almost all portfolio content lives in one place:
- **`HERO_DESC`**, **`HERO_ROLES`**, **`HERO_STATS`** — Hero subtitle, typing animation phrases, and stat cards.
- **`PERSONAL_INFO`** & **`LANGUAGES`** — Location, education, and language proficiency bars.
- **`TECHNICAL_SKILLS`** & **`SOFT_SKILLS`** — Skill categories, tags, and soft skill descriptions.
- **`ACHIEVEMENTS`** — Timeline milestones, dates, descriptions, and certificate links.
- **`PROJECTS`** — Project titles, stacks, walkthrough highlights, GitHub links, and thumbnail paths.
- **`VISION_MILESTONES`** — Long-term career goals.
- **`SOCIAL_LINKS`** — LinkedIn, GitHub, Instagram, and email links.

### Update Images or Your Resume PDF
Replace files inside the **`public/`** folder (keep the same filenames, or update the paths in `src/data/portfolioData.js`):
- **Portrait:** `public/portrait.png` (`PORTRAIT_IMAGE_URL`)
- **Project thumbnails:** `public/SmartInterestX.png`, `public/OfficeEase.png`, `public/portfolio_thumbnail.png`
- **Resume / CV:** `public/SoeMyint_Resume.pdf` (`RESUME_PDF_URL`) — automatically updates **View CV**, **Download CV**, **View Resume**, **Download Resume**, and the resume preview modal.

### Add New Skill Icons
If you add a new skill name inside `TECHNICAL_SKILLS` in `src/data/portfolioData.js`, add its matching `@dev.icons/react` icon mapping inside **`src/components/SkillIcon.jsx`**.

### Change Colors, Fonts, or Animations
Edit **`src/index.css`**:
- Theme colors (`--color-surface`, `--color-electric-violet`, `--color-neon-cyan`, etc.) and fonts are defined inside the `@theme { ... }` block.
- To change Google Fonts, update the `<link>` tags in **`index.html`** and matching `--font-*` variables in **`src/index.css`**.

### Edit Section Layouts or Modals
Each section has its own component inside **`src/components/`** (e.g., `HeroSection.jsx`, `AchievementsSection.jsx`, `ProjectsSection.jsx`, `Modals.jsx`). Contact form email destination is set in **`src/components/ContactSection.jsx`** (`mailto:...`).

---

## Building & Deploying

To create an optimized static build for hosting (Vercel, Netlify, Cloudflare Pages, GitHub Pages, etc.):

```bash
npm run build
```

The production output is generated in **`dist/`**, which can be deployed directly to any static hosting provider.
