# Kushal Sharma — Developer Portfolio

A responsive, purpose-led portfolio built with React, Vite, Tailwind CSS v4, and Lucide React.

## Highlights

- Responsive navigation with active-section highlighting.
- Persistent dark/light theme switch.
- Resume download from the `public/` directory.
- About section focused on engineering principles and problem-solving approach.
- Project search and category filters.
- Project case studies explaining the problem, contribution, engineering approach, and practical value.
- Copy-email action, reading progress indicator, and back-to-top control.
- Keyboard-dismissable project detail dialogs and reduced-motion support.

## Requirements

- Node.js 18.18+ (Node.js 20+ recommended)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Resume

The resume PDF is stored at:

```text
public/Kushal Sharma - .NET Full Stack Developer Resume.pdf
```

The hero's **Download Resume** link points to this file. Keep the filename in `src/data/portfolioData.js` in sync if you replace it.

## Update portfolio content

Edit `src/data/portfolioData.js` to update profile details, summary, skills, experience, projects, and education.

Project case-study copy is written to describe the purpose and contribution without inventing performance metrics or unverified business outcomes. Review every statement for accuracy before publishing.

## Build for production

```bash
npm install
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Deployment

For Vercel:
- Framework preset: Vite
- Root directory: `./`
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

Commit and push the updated source to the existing GitHub repository, then redeploy the Vercel project connected to that repository.
