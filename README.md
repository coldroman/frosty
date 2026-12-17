<div align="center">

  <a href="https://coldroman.github.io/Frosty/">
    <img
      src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='68' height='68' viewBox='0 0 24 24'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' stop-color='%2338bdf8'/%3E%3Cstop offset='100%25' stop-color='%230284c7'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cg fill='none' stroke='url(%23g)' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71'/%3E%3Cpath d='M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71'/%3E%3C/g%3E%3C/svg%3E"
      alt="Frosty link icon"
      width="68"
      height="68"
    />
  </a>

  <h1>Frosty</h1>

  <p>
    <strong>A calm, modern home for all your links — crafted with glass, light, and care.</strong>
  </p>

  <p>
    <a href="https://coldroman.github.io/Frosty/"><strong>↗ Open Live Demo</strong></a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-18.3-20232a?style=flat-square&logo=react&logoColor=61dafb" alt="React" />
    <img src="https://img.shields.io/badge/TypeScript-5.6-0f172a?style=flat-square&logo=typescript&logoColor=38bdf8" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-0f172a?style=flat-square&logo=tailwindcss&logoColor=38bdf8" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Vite-6.0-0f172a?style=flat-square&logo=vite&logoColor=38bdf8" alt="Vite" />
  </p>

</div>

<br />

## ✨ About the Project

**Frosty** brings together your social profiles, projects, music, and ways to reach you inside one clean, thoughtfully designed card.

Instead of a cluttered list of buttons, every detail is tuned to feel effortless and welcoming: translucent frosted glass, soft drifting ambient light on desktop, smooth theme and language transitions, and tactile micro-interactions that respond naturally to your cursor. It loads fast, looks great on any screen, and stays completely static and lightweight.

---

## 🌟 What Makes It Special

| Feature | Experience |
| :--- | :--- |
| **🌗 Dual Themes** | Smoothly switch between a calm midnight palette (`#020408`) and a bright, airy daylight look (`#e6eef7`). |
| **🌐 Bilingual (EN / RU)** | Instant language switching with soft cross-fade transitions across every label and bio line. |
| **📱 Tuned for Mobile** | Heavy background animations, wheel auto-expand, and hover scaling are disabled on phones for smooth performance and better battery life. |
| **🎨 Brand-Reactive Cards** | Social links light up with each platform's signature color and glow on hover, with one-click copy toasts for Discord and your `@handle`. |
| **💬 Expandable Telegram Menu** | A neat collapsible submenu that keeps direct messages and your channel neatly organized in one place. |
| **🖱️ Fluid Link Drawer** | Expand extra links with a click or a gentle mouse-wheel scroll on desktop. |

---

## 🗂️ Project Structure

```text
frosty/
├── src/
│   ├── components/
│   │   └── Icons.tsx        # Inline SVG UI & brand icons
│   ├── data/
│   │   └── profile.ts       # Profile info, EN/RU copy, and social links
│   ├── App.tsx              # Main interactive card, theme & language logic
│   ├── index.css            # Tailwind styles & desktop-only ambient motion
│   └── main.tsx             # React entry point
├── index.html               # HTML shell with custom gradient link favicon
├── package.json             # Dependencies & scripts
├── postcss.config.js        # PostCSS configuration
├── tailwind.config.js       # Tailwind theme config
├── tsconfig.json            # TypeScript settings
└── vite.config.ts           # Vite production build config
```

---

## 🚀 Getting Started

```bash
# Clone the repository
git clone https://github.com/coldroman/Frosty.git
cd Frosty

# Install dependencies
npm install

# Run locally
npm run dev

# Build for production
npm run build
```

---

## ⚙️ Quick Customization

Everything personal lives in a single file — **`src/data/profile.ts`**:

- **`PROFILE_CONFIG`** — your display name, `@handle`, avatar URL, initials fallback, and `en` / `ru` text.
- **`SOCIAL_LINKS`** — your ordered list of cards with custom gradients, glow colors, and optional click-to-copy actions.
- **`DEFAULT_VISIBLE_COUNT`** — how many links are visible before opening the drawer.

---

## 📄 License

This project is dual-licensed under [CC0 1.0 Universal](./LICENSE) and the [MIT License](./LICENSE-MIT).