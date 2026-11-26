# Saksham Pasrija — Personal Portfolio Website

An editorial, high-performance portfolio website built with React 19, Vite, and custom CSS, reverse-engineered and styled after [arnavarya.vercel.app](https://arnavarya.vercel.app/) and tailored specifically for **Saksham Pasrija** (BBA in Artificial Intelligence at Stride School of Business).

---

## ✨ Features & Architecture

- **Interactive 3D Particle Hero Canvas**: Custom HTML5 2D projection math and particle matrix with real-time mouse/drag parallax, animated SVG signature, and floating status pill.
- **Kinetic Marquee Banner**: Smooth dual-track infinite CSS animation highlighting core competencies (`AI AUTOMATION`, `BUSINESS ANALYTICS`, `FINTECH`, `AGENTIC WORKFLOWS`, `FULL-STACK DEV`).
- **Editorial Typography & Film Grain**: Dark editorial theme (`#0a0c0b`) with acid orange accents (`#ff4c24`), Google Fonts (`Instrument Serif`, `Inter`, `Archivo`, `JetBrains Mono`), and SVG analog film grain filter.
- **Pinned Perspective Story Picker**: Interactive tabs (`01 Business-Minded`, `02 Technology-Driven`, `03 Build with Impact`) exploring vision and approach.
- **Warp Radial Canvas**: Perspective warp grid canvas leading directly into the project showcase.
- **Dynamic Project Showcase**: Fluid typography project rows with live category filters (`All work (07)` and `Featured (04)`) and a rotating magnetic cursor badge (`rf-float`).
- **Deep Architecture Modal (`#project/<slug>`)**: In-depth modal dialog featuring project metadata, operational challenges, technical 3-tier architecture (Frontend, Logic, Data Layer), key workflows, and direct links.
- **Verified Credentials & Lightbox**: Interactive credentials cards featuring **IIT Madras Introduction to Data Science and AI** with an instant image lightbox modal to inspect the certificate, McKinsey Forward, IMC 2026, and Product Management Masterclass.
- **Business Exposure & Leadership**: Guru Nanak Enterprises operational breakdown and college Cultural Club leadership.
- **Toolkit & Tech Stack Grid**: Interactive category cards with Lucide icons and competency chips.
- **Responsive Contact Section**: One-click copy email (`sakshampasrijaa@gmail.com`) and phone (`+91 9817322095`), social profiles, and an interactive message form.
- **Dark / Light Theme Toggle**: Persistent mode switcher with full custom CSS variables and smooth transitions.

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Local Development Server
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### 3. Build for Production
```bash
npm run build
```
The optimized production bundle will be generated in `dist/`.

### 4. Preview Production Build
```bash
npm run preview
```
Open `http://localhost:4173` in your browser.

---

## 🛠️ How to Customize

### 1. Update Profile Photo
Place your high-resolution portrait photograph at:
```
public/saksham.jpg
```

### 2. Add Your Resume PDF
Drop your updated resume into the `public` directory:
```
public/resume.pdf
```
The "Resume" button in the navigation header will automatically download this file.

### 3. Update Projects & Data
All portfolio data (projects, skills, certifications, experience) is cleanly isolated in:
```
src/data/portfolioData.js
```
You can add new projects, adjust GitHub/demo links, or update your bio by editing this file.

---

## 🌐 Deploy to Vercel (1-Click)

1. Push this repository to your GitHub account:
   ```bash
   git remote add origin https://github.com/sakshampasrija/portfolio.git
   git branch -M main
   git push -u origin main
   ```
2. Go to [vercel.com](https://vercel.com) -> **Add New Project** -> Import your GitHub repository.
3. Framework Preset: **Vite** (detected automatically).
4. Click **Deploy** — your portfolio is live worldwide!
