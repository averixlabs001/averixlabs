# Averix Labs Website

Enterprise Software & Applied AI landing experience and interactive product showcase for **Averix Labs** (*Ideas made useful*).

## Tech Stack

- **Framework**: React 19 + TypeScript 5.7
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animation**: Motion (`motion/react`)
- **Icons**: Lucide React
- **Contact Form**: Web3Forms API

## Key Features

- **Enterprise Command Canvas**: Interactive telemetry widget (`Overview`, `Infrastructure`, `Operations`, `Voice AI`) with animated SVG area charts, pulsing live indicator, and count-up metrics.
- **01 / Capabilities**: Six engineering capabilities with animated vector illustrations and replay controls.
- **02 / Shipped Systems**: Interactive showcase for 7 production systems (**Boltman**, **Restaurant AI**, **GasFlow**, **ResourceFlow**, **MyBuddy**, **StudyAI**, **Rent Easy**) with animated workflow blueprints and a full-width interactive product sandbox modal (including an iOS device simulation for StudyAI and live POS/ERP simulations for Boltman & GasFlow).
- **03 / Delivery Engine**: Five-stage engineering lifecycle (*Frame*, *Shape*, *Build*, *Validate*, *Handoff*).
- **04 / Contact**: Engineering brief form wired to Web3Forms for direct email notifications.

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   Copy `.env.example` to `.env` and set your Web3Forms access key:

   ```bash
   cp .env.example .env
   ```

   ```env
   VITE_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

4. **Build for production**

   ```bash
   npm run build
   ```

## Project Structure

```text
├── index.html
├── public/
│   ├── boltman-logo.png
│   └── favicon.svg
├── src/
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   ├── components/
│   │   └── ProjectArtwork.tsx
│   └── demos/
│       ├── EnterpriseDemos.tsx
│       ├── PlatformDemos.tsx
│       └── SystemDemos.tsx
├── .env.example
├── package.json
└── vite.config.ts
```
