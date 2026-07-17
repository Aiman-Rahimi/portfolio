# Mohamad Aiman Rahimi — Personal Portfolio

A production-ready personal portfolio website built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🛠 Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (animations)
- **Lucide Icons**

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx         # Root layout with metadata
│   └── page.tsx           # Main page (assembles all sections)
├── components/
│   ├── Navbar.tsx         # Fixed nav with mobile hamburger
│   ├── Hero.tsx           # Animated hero with typing effect
│   ├── About.tsx          # About section with stats
│   ├── Experience.tsx     # Timeline work experience
│   ├── Projects.tsx       # Project cards with links
│   ├── Skills.tsx         # Categorized skill grid
│   ├── Achievements.tsx   # Awards & recognition
│   ├── Contact.tsx        # Contact form + info
│   ├── Footer.tsx         # Footer with socials
│   ├── ScrollProgress.tsx # Scroll progress bar
│   └── BackToTop.tsx      # Back to top button
├── styles/
│   └── globals.css        # Global styles + animations
├── next.config.js
├── tailwind.config.ts
└── tsconfig.json
```

## ✨ Features

- 🎨 Dark modern theme with glassmorphism
- 🌀 Framer Motion scroll animations
- ⌨️ Animated typing effect in Hero
- 📱 Fully responsive (mobile, tablet, desktop)
- 📊 Scroll progress indicator
- ⬆️ Back to top button
- 🎯 Smooth scroll navigation
- 💬 Contact form with loading state
- 🌟 Timeline experience section
- 🏆 Achievements section

## 📧 Customization

Update the following in each component:
- Personal info in `Hero.tsx`
- Bio text in `About.tsx`
- Work history in `Experience.tsx`
- Projects in `Projects.tsx`
- Resume link in `Hero.tsx` (href on Download button)
