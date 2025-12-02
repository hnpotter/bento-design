# Brick & Bolt Redesign 🏗️

A modern, neumorphic redesign of a construction tech platform, focusing on user trust, pricing transparency, and visual elegance. This project leverages **Glassmorphism** and **Neumorphism (Soft UI)** design principles to create a tactile, premium user experience for real estate and construction services.

![Project Banner](https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1200&h=400)

## ✨ Key Features

### 🎨 Design System
- **Neumorphism (Soft UI):** Custom Tailwind utilities (`neu-flat`, `neu-pressed`, `neu-concave`) for tactile buttons and cards.
- **Glassmorphism:** Frosted glass effects for overlays and floating elements.
- **Organic Shapes:** Non-rectangular, fluid layout elements for a modern aesthetic.
- **Dark Mode Integration:** High-contrast dark sections mixed with light neumorphic elements for visual depth.

### 🛠️ Functional Components
- **Interactive Cost Estimator:** 
  - Real-time price calculation based on area and location.
  - Dynamic **Recharts** pie chart visualization.
  - Package comparison (Basic, Classic, Premium) with visual tier differentiation.
- **Project Showcase:**
  - Grid layout with hover effects and status ribbons (Completed, Ongoing).
  - Detail cards with bed/bath/area specs.
- **Process Timeline:**
  - Colorful, gradient-connected step-by-step user journey.
  - Interactive hover states with "ribbon" animations.
- **AI Chat Widget:**
  - Integrated Google Gemini AI for instant customer support.

## 🚀 Tech Stack

- **Framework:** [React 18](https://react.dev/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Charts:** [Recharts](https://recharts.org/)
- **AI:** Google Gemini API

## 💻 Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm or yarn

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
   Create a `.env.local` file in the root directory and add your Gemini API key:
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
├── components/           # Reusable UI components
│   ├── CostEstimator.tsx # Pricing engine logic & UI
│   ├── ProcessTimeline.tsx # Steps visualization
│   ├── ProjectShowcase.tsx # Property grid
│   └── ChatWidget.tsx    # AI assistant
├── services/
│   └── geminiService.ts  # AI API integration
├── App.tsx               # Main landing page layout
└── index.html            # Entry point & global styles
```

## 🎨 Custom CSS Utilities

The project uses custom CSS classes defined in `index.css` (or injected via Tailwind) for the neumorphic look:

- `.neu-flat`: Standard raised element (cards, buttons).
- `.neu-pressed`: Recessed element (inputs, active states).
- `.neu-icon-btn`: Circular button with soft shadow.
- `.neu-glass`: Frosted glass effect.

---

© 2024 Brick & Bolt Redesign. Crafted with precision.
