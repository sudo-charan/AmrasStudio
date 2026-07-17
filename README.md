# Amra's Studio — Everlasting Handcrafted Floral Storefront

An elegant, premium Single Page Application (SPA) designed for **Amra's Studio** in Margao, Goa. This application features a bespoke interactive bouquet builder, a digital product showcase catalog, and an automated merchant coordination panel linking customer specifications directly to the studio's WhatsApp.

---

## 🌸 Project Overview

Amra's Studio specializes in slow-crafted, everlasting floral arrangements hand-twined from premium imported wire and pipe cleaners. This project provides a matching premium client storefront experience.

---

## ✨ Features

1. **Digital Catalog Showcase**: Filterable showcase of bridal bouquets, custom flower baskets, single stems, and glowing ambient floral lamps.
2. **Bespoke Bouquet Builder**: Interactive 9-step drawer customizer prompting users to configure bouquet categories, specific flowers, ribbon wrappers, LED fairy light overlays, handwritten card notes, and reference templates.
3. **Automated WhatsApp Redirection**: Compiles client choices and delivery information into a beautifully formatted markdown message and launches WhatsApp for direct merchant confirmation.
4. **Merchant Control Gateway**: Secure, locally persistent owner portal (`/hidden-admin-gateway`) providing inventory management, stock status toggles, incoming client order logs, and a CSV file backup generator.
5. **Swipeable Gallery Lightbox**: Smooth, swipeable fullscreen lightbox carousel on the studio feed to browse reference designs.
6. **Isolated Page Stylesheets**: Strict styling separation where page css assets are compiled cleanly under a unified global bundle.

---

## 🛠️ Technology Stack

- **Core**: React 19 (TypeScript), Vite 8, React Router DOM 7
- **Icons & Assets**: Lucide React
- **Styling**: Vanilla CSS with Tailwind CSS v4 directives
- **State & Persistence**: React Hooks + LocalStorage syncing logs database
- **Performance**: React.lazy() & Suspense route code splitting

---

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed (v18+ recommended) or [Bun](https://bun.sh/).

### Installation

1. Clone the repository and navigate into it:
   ```bash
   cd AmrasStudio
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

### Development Server

Run the development server locally:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

### Build Compilation

Compile the client bundle for production:

```bash
npm run build
```

Vite compiles a highly optimized Single Page Application into the `dist/` directory in under 400ms.

---

## 📂 Folder Structure

```
src/
├── assets/
│   └── images/         # Organized image assets
│       ├── hero/
│       ├── collections/
│       └── gallery/
├── components/
│   ├── layout/         # Header Navbar and Footer structures
│   ├── sections/       # Decoupled component scopes for Home, Store, and Admin
│   └── ui/             # Reusable atomic UI parts
├── lib/                # Database and localStorage controller hooks
├── pages/              # Lazy-loaded page components (Home, Store, About, FAQ, Admin)
├── styles/             # Modular CSS sheets
├── App.tsx             # Route paths mapping
├── main.tsx            # Bootstrap entry point
└── index.css           # Global layout directives and CSS imports
```

---

## 🔑 Administrative Backdoor

Admin operations can be accessed via the backdoor copyright separator dot (`·`) at the bottom of the footer, or by navigating directly to:

- **Path**: `/hidden-admin-gateway`
- **Email**: `amrasstudio.co@gmail.com`
- **Password**: `admin123`

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
