<div align="center">

  <h1>❄️ Frosty</h1>

  <p>
    <strong>A minimalist, glassmorphic personal link-in-bio page crafted in an icy aesthetic.</strong>
  </p>

  <p>
    <a href="https://coldroman.github.io/Frosty">
      <img src="https://img.shields.io/badge/Live_Demo-coldroman.github.io-38bdf8?style=for-the-badge&logo=githubpages&logoColor=white" alt="Live Demo" />
    </a>
    <img src="https://img.shields.io/badge/React-18.3-20232a?style=for-the-badge&logo=react&logoColor=61dafb" alt="React" />
    <img src="https://img.shields.io/badge/TypeScript-5.6-0f172a?style=for-the-badge&logo=typescript&logoColor=38bdf8" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-0f172a?style=for-the-badge&logo=tailwindcss&logoColor=38bdf8" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Vite-6.0-0f172a?style=for-the-badge&logo=vite&logoColor=38bdf8" alt="Vite" />
  </p>

</div>

<br />

## 📖 About the Project

**Frosty** is a lightweight, high-craft personal landing page built to bring all your social profiles, creative work, and contact channels together in one calm, frost-kissed card.

Designed around translucent frosted glass, subtle ambient light orbs, and tactile micro-interactions, it balances visual depth with crisp readability and effortless mobile performance—deploying automatically as a static bundle to GitHub Pages.

---

## ✨ Highlights

| Feature | Description |
| :--- | :--- |
| **🌓 Dual Themes** | Seamless switching between deep midnight ice (`#020408`) and crisp daylight frost (`#e6eef7`). |
| **🌐 Bilingual UI (EN / RU)** | Instant language toggle with smooth vertical cross-fade text transitions. |
| **📱 Mobile-First Tuning** | Ambient orb animations, wheel auto-expand, and heavy hover effects are disabled on phones for smooth 60 FPS and battery efficiency. |
| **🎨 Brand-Reactive Cards** | Social links illuminate with each platform's signature gradient and glow on desktop hover, plus one-click copy toasts and an expandable Telegram submenu. |
| **🖱️ Expandable Drawer** | Smooth height-interpolated link drawer with desktop mouse-wheel gesture support. |
| **🚀 Zero-Config CI/CD** | Pre-configured GitHub Actions workflow builds and publishes the Vite bundle to GitHub Pages on every push to `main`. |

---

## 🗂️ Project Structure

```text
frosty/
├── .github/
│   └── workflows/
│       └── deploy.yml       # Automated GitHub Pages build & deployment
├── src/
│   ├── components/
│   │   └── Icons.tsx        # Crisp inline SVG UI & brand icons
│   ├── data/
│   │   └── profile.ts       # Profile info, EN/RU translations, and social links
│   ├── App.tsx              # Main interactive card & theme/language logic
│   ├── index.css            # Tailwind directives & desktop-only ambient animations
│   └── main.tsx             # React root entry point
├── index.html               # HTML shell with custom gradient link favicon
├── package.json             # Dependencies & build scripts
├── postcss.config.js        # PostCSS configuration
├── tailwind.config.js       # Tailwind CSS theme extensions
├── tsconfig.json            # TypeScript compiler options
└── vite.config.ts           # Vite production build setup
```

---

## 🛠️ Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/coldroman/frosty.git
cd frosty

# 2. Install dependencies
npm install

# 3. Start the local dev server
npm run dev

# 4. Build the production bundle into dist/
npm run build
```

---

## ⚙️ Customization

All personal details, localization strings, and social cards live in a single configuration file — **`src/data/profile.ts`**:

- **`PROFILE_CONFIG`** — display name, `@handle`, avatar URL, fallback initials, and `en` / `ru` UI copy.
- **`SOCIAL_LINKS`** — ordered list of social cards with custom gradients, ambient glow colors, and optional click-to-copy behavior.
- **`DEFAULT_VISIBLE_COUNT`** — number of links shown before expanding the drawer.

---

<div align="center">
  <sub>Crafted with ❄️ by <a href="https://github.com/coldroman">@coldroman</a></sub>
</div>