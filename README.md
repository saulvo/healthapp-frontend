# Healthy App - Interview Test Project

[Demo on Vercel](https://healthapp-frontend.vercel.app/)  
![Preview](./public/cover.png)

---

## 📖 Overview

This repository implements the **Healthy App frontend test project**.  
It reproduces the design from Figma and implements the following pages:

- **Top Page** (after login) — Date/Achievement, Weight & Body Fat chart, Input button, Meal history
- **My Record Page** — Graph, Exercise records, Diary, Entry navigation
- **Column Page** — Health articles (public, no login required)

---

## 🚀 Getting Started

### 1. Clone project

```bash
git clone https://github.com/sonvt-fe/react-test-healthy.git
cd react-test-healthy
```

### 2. Install dependencies

This project uses Bun (you can also switch to npm/yarn if preferred).
Make sure you are running Node.js >= 18.

```bash
bun install
```

### 3. Run development

```bash
bun run dev
```

### 4. Build for production

```bash
bun run build
```

### 5. Start production server

```bash
bun run start
```

## 🔗 API Integration

- By default, the app uses mock data located in `./src/mock/`
- To connect with a real API, modify the fetch logic in `./src/lib/`

## 🛠️ Tech Stack

- [Next.js](https://nextjs.org/) — React framework with hybrid static/server rendering & routing

- [Chart.js](https://react-chartjs-2.js.org)(react-chartjs-2) — Flexible charting library

- [Tailwind CSS](https://tailwindcss.com/) — Utility-first CSS framework

- [TypeScript](https://www.typescriptlang.org/) — Strongly typed JavaScript

## Project Structure

```bash
$PROJECT_ROOT
├── public/           # Static assets (images, icons, etc.)
└── src/
    ├── app/          # Next.js App Router pages
    ├── components/   # Reusable UI components
    ├── constant/     # Static constants
    ├── hooks/        # Custom React hooks
    ├── types/        # TypeScript types/interfaces
    ├── lib/          # API client / utilities for data fetching
    ├── mock/         # Fake/mock data
    └── utils/        # General utility functions
```

## ✅ Notes

Requires Node.js >= 18.0.0

Recommended: Bun
or npm >= 8

## 👤 Author

[SaulVo](https://saulvo.info/) — Frontend Developer
