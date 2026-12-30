# Atanu Manna — Developer Portfolio

A modern, responsive developer portfolio showcasing my full-stack
projects, professional experience, technical skills, and education.

Built with React, Vite, and Tailwind CSS using a modular,
component-based architecture.

## Live Website

[View Portfolio](https://portfolio-atanu.vercel.app/)

## About Me

I am a Full Stack Developer focused on building secure,
responsive MERN applications with practical AI integrations.

- B.Tech in Information Technology, RCC IIT (2022–2026)
- Completed Full Stack Developer internship at SETU
- Based in Kolkata, West Bengal, India
- Available for immediate joining
- Open to relocation across India

## Technology Stack

| Technology | Purpose |
| --- | --- |
| React.js | Component-based user interface |
| Vite | Development server and production build |
| JavaScript | Application logic |
| Tailwind CSS | Responsive styling and design system |
| Lucide React | Lightweight icon library |
| CSS Animations | Interface transitions and micro-interactions |
| Oxlint | Static code analysis |
| Vercel | Website hosting |

## Features

- Responsive, dark-first interface
- Sticky navigation with active section tracking
- Mobile navigation menu
- Centralized profile and project data
- Professional experience timeline
- Flagship project showcase
- Algorithmic project showcase
- Categorized technical skills
- Education and certification details
- Resume download
- Email copying and social links
- Keyboard navigation and reduced-motion support
- SEO metadata and structured data
- Branded favicon and social sharing image
- robots.txt and XML sitemap

## Featured Projects

### Imagify — AI Image Generation Platform

AI-powered image generation and editing platform with
authentication, credit-based usage, payment integration,
and reusable character profiles.

- [Live Demo](https://imagify-27.vercel.app/)
- [Repository](https://github.com/Atanu93/Imagify_27)

### Chatify — Real-Time Chat Platform

MERN messaging application featuring real-time communication,
authentication, online presence, and media sharing.

- [Live Demo](https://chatify-social.vercel.app/login)
- [Repository](https://github.com/Atanu93/chatify_app_2026)

### AI-Powered E-Learning Platform

Full-stack learning platform with course modules, quizzes,
progress tracking, and a RAG-based AI chatbot.

- [Live Demo](https://e-learning-platform-ten-umber.vercel.app/)
- [Repository](https://github.com/Atanu93/E_Learning_platform)

### Noise Filtering — Algorithmic Module

Standalone Python-based image noise filtering module focused
on preprocessing and noise reduction.

Repository-only project, without a frontend interface by design.

- [Repository](https://github.com/Atanu93/Noise-Filtering)

## Project Structure

```text
portfolio/
├── public/
│   ├── favicon.svg
│   ├── favicon.png
│   ├── og-image.png
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Experience.jsx
│   │   ├── Projects.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── AlgorithmicProjectCard.jsx
│   │   ├── Skills.jsx
│   │   ├── Education.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── profile.js
│   ├── hooks/
│   │   └── useActiveSection.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── .oxlintrc.json
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Getting Started

### Prerequisites

- Node.js compatible with the installed Vite version
- npm
- Git

### Installation

```bash
git clone https://github.com/Atanu93/portfolio_Atanu.git
cd portfolio_Atanu
npm ci
```

### Run Locally

```bash
npm run dev
```

Open the development server URL displayed in the terminal.

## Available Scripts

| Command | Description |
| --- | --- |
| npm run dev | Start the development server |
| npm run build | Generate the production build |
| npm run preview | Preview the production build |
| npm run lint | Run static code analysis |
| npm audit | Check for reported dependency vulnerabilities |

## Configuration

Portfolio content is centrally maintained in:

```text
src/data/profile.js
```

Application-wide styling and design tokens are maintained in:

```text
src/index.css
```

SEO and social sharing metadata are maintained in:

```text
index.html
```

When changing personal information or the production domain,
also review the SEO metadata, sitemap, robots.txt, and social
sharing image.

## Deployment

The project is designed for static deployment on Vercel.

- Framework: Vite
- Install command: npm ci
- Build command: npm run build
- Output directory: dist

No backend server or database is required to run the portfolio.

## Contact

- Email: amanna307@gmail.com
- LinkedIn: https://linkedin.com/in/atanu18
- GitHub: https://github.com/Atanu93
- Portfolio: https://portfolio-atanu.vercel.app/

---

Designed and developed by Atanu Manna.
