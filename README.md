# Bolt. Construction Intelligence

A modern, "Swiss Precision" redesign of a construction tech platform, focusing on architectural elegance, high trust, and data-driven transparency. This project uses a strict 12-column Bento Grid layout, architectural typography, and a stark, high-contrast aesthetic to convey precision and reliability.

## ✨ Key Features

### 🎨 Design System: "Swiss Precision"
- **Bento Grid Layout:** Content organized in strict, rectangular blocks (12-column grid).
- **Architectural Typography:** 
  - Headlines: `Space Grotesk` (Heavy, tight tracking).
  - Body: `Inter` (Neutral, high legibility).
  - Specs: `JetBrains Mono` (Technical data).
- **High Contrast Palette:** Stark Black (`Zinc-950`) on White/Zinc-50, with Electric Blue (`#2563EB`) accents.
- **Micro-Interactions:** Subtle hover states, "assembled" entrance animations using Framer Motion.

### 🛠️ Functional Components
- **"Living Blueprint" Hero:** Interactive isometric visuals and key metrics.
- **Smart Cost Estimator:** 
  - Real-time price calculation based on area and location.
  - Interactive dashboard with material toggles and visual feedback.
  - Dynamic cost breakdown charts.
- **Live Project Feed:**
  - Real-time construction site updates (Digital Twin concept).
  - Visual timeline and status indicators.
- **Process Workflow:** Step-by-step journey visualization.
- **AI Chat Widget:** Integrated Google Gemini AI for instant consultation.

## 🚀 Tech Stack

- **Framework:** [React 19](https://react.dev/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Animation:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Charts:** [Recharts](https://recharts.org/)
- **AI:** Google Gemini API

## 💻 Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd bolt-redesign
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory (optional, for AI features):
   ```env
   VITE_GEMINI_API_KEY=your_api_key_here
   ```

4. **Run Development Server**
   ```bash
   npm run dev
   ```

5. **Build for Production**
   ```bash
   npm run build
   ```

## 📂 Project Structure

```
bolt-redesign/
├── public/             # Static assets (favicon, etc.)
├── src/
│   ├── components/     # React components (Hero, Estimator, etc.)
│   ├── lib/            # Utilities (cn, clsx helpers)
│   ├── services/       # API integrations (Gemini)
│   ├── App.tsx         # Main layout
│   └── index.css       # Tailwind directives & global styles
├── netlify.toml        # Deployment configuration
├── tailwind.config.js  # Design system tokens
└── vite.config.ts      # Vite configuration
```

---

© 2024 Bolt Construction Tech. Built with precision.
