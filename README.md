# 🌿 PlantCo — Plant Shop Frontend

A pixel-perfect, responsive plant e-commerce landing page built with **Next.js** and **Tailwind CSS**.

---

## 📦 Tech Stack

- **Next.js 14** — React framework
- **Tailwind CSS 3** — Utility-first CSS
- **DM Sans + Playfair Display** — Google Fonts (loaded via CSS)
- **SVG Illustrations** — All plant visuals are custom inline SVGs (no external images required)

---

## 🚀 Getting Started

### Prerequisites
- Node.js **v18+** (LTS recommended)
- npm **v9+** or yarn

### Install & Run

```bash
# 1. Navigate into the project
cd plant-shop

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🏗️ Build for Production

```bash
npm run build
npm run start
```

---

## 📁 Project Structure

```
plant-shop/
├── components/
│   ├── Button.js           # Reusable button (primary/outline/accent variants)
│   ├── Footer.js           # Footer with newsletter, links, social icons
│   ├── HeroBanner.js       # Hero section with SVG plant illustration
│   ├── Navbar.js           # Sticky navbar with responsive hamburger menu
│   ├── PlantCard.js        # Product card with hover effects & wishlist
│   ├── SectionTitle.js     # Reusable section heading component
│   └── TestimonialCard.js  # Customer review card (featured & standard)
├── pages/
│   ├── _app.js             # Next.js app wrapper
│   └── index.js            # Main page (all sections assembled)
├── styles/
│   └── globals.css         # Tailwind directives + custom CSS utilities
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

---

## 📄 Page Sections

| Section | Description |
|---|---|
| **Navbar** | Logo, nav links, search/cart/user icons, mobile hamburger |
| **Hero** | Banner with SVG plant, CTA buttons, stats, floating badges |
| **Features Bar** | Free delivery, guarantee, eco packaging, support |
| **Trending Plants** | 4 plant cards with image, price, rating, hover add-to-cart |
| **Top Selling Plants** | 8 plant cards with category filter tabs |
| **Customer Reviews** | Testimonials with rating bars and overall score |
| **O₂ Plants** | Featured section with dark background, benefits list, CTA |
| **Footer** | Brand, quick links, categories, newsletter form, social icons |

---

## ✨ Features

- ✅ Fully responsive (320px–1440px)
- ✅ Mobile hamburger drawer navigation
- ✅ Hover add-to-cart on product cards
- ✅ Wishlist toggle with heart animation
- ✅ Sticky navbar with scroll shadow
- ✅ Newsletter form with success state
- ✅ Semantic HTML & ARIA labels throughout
- ✅ Keyboard-accessible navigation
- ✅ Focus indicators on all interactive elements
- ✅ Custom SVG plant illustrations (no external images)

---

## 🎨 Design System

| Token | Value |
|---|---|
| Primary Green | `#3A5F3C` |
| Accent Gold | `#F5A623` |
| Background | `#F9F6F0` |
| Dark | `#1A2E1B` |
| Body Font | DM Sans |
| Display Font | Playfair Display |

https://plants-shops.netlify.app/
