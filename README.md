# Habit Tracker

A clean, responsive daily habit tracking app built with React, Tailwind CSS, and Vite.

## Features

- Add, rename, and delete habits
- Weekly grid to mark habits complete day by day
- Streak counter per habit (🔥)
- Week navigation (previous / next / today)
- Fully persistent via localStorage
- Responsive on mobile and desktop
- Accessible keyboard navigation

## Tech Stack

- React 19
- Tailwind CSS v3
- Vite
- date-fns

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## Deployment

Live URL: https://habit-tracker-lovat-five.vercel.app

To deploy on Vercel:

1. Push to GitHub
2. Import repo on vercel.com
3. Deploy (no config needed, Vite is auto-detected)

## Folder Structure

```
habit-tracker/
├── public/
├── src/
│   ├── components/
│   ├── hooks/
│   ├── storage/
│   ├── utils/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```
