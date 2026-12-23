# Kushal Sharma — Developer Portfolio

A responsive, single-page portfolio built with React, Vite, Tailwind CSS v4, and Lucide React.

## Requirements

- Node.js 18.18+ (Node.js 20+ recommended)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Add your resume

Place your actual PDF at:

```text
public/resume.pdf
```

The hero's **Download Resume** link is already configured to use `/resume.pdf`. Until you add the file, the link will not have a real PDF to download.

## Update personal details

Edit `src/data/portfolioData.js` to update contact details, professional summary, skills, experience, projects, and education.

## Build for production

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Deployment

Deploy the `dist/` directory to any static hosting provider that supports Vite builds, such as Netlify, Vercel, or GitHub Pages. Configure the build command as `npm run build` and output directory as `dist`.

Before publishing:
- Replace `https://your-domain.example` in `index.html` with your real portfolio URL.
- Add `public/resume.pdf`.
- Confirm that the dates and experience details are accurate.
