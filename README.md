# Roka Ramen Website

Modern Japanese Ramen Craft House — Production-ready Next.js website for Roka Ramen, Yogyakarta.

## Stack

- **Next.js 15** App Router
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (minimal, intentional animations)
- **Google Fonts** — Noto Serif JP, DM Serif Display, Manrope

## Features

- ✅ Fullscreen cinematic hero with steam animations
- ✅ The Roka Method — editorial 4-card layout
- ✅ Menu section with **book-flip card interaction** (click any card to flip)
- ✅ Interactive Build Your Bowl configurator with step-by-step UX
- ✅ Sides & Desserts editorial grid
- ✅ Gallery using provided Roka Ramen photos in masonry layout
- ✅ Testimonials with scrolling marquee strip
- ✅ Location with Google Maps embed + opening hours
- ✅ Sticky responsive navbar with mobile drawer
- ✅ SEO metadata, OpenGraph, JSON-LD schema
- ✅ Logo used as favicon/tab icon
- ✅ Halal / No Pork / No Alcohol branding throughout
- ✅ Fully responsive mobile-first design

## Brand Colors

| Color         | Hex       |
|---------------|-----------|
| Primary Navy  | `#1F2D6B` |
| Off White     | `#F6F4EF` |
| Black Ink     | `#111111` |
| Warm Cream    | `#EDE8DF` |
| Muted Gray    | `#7E8794` |
| Japanese Red  | `#A73333` |

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open browser
# http://localhost:3000
```

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
roka-ramen/
├── app/
│   ├── globals.css       # Global styles, animations, brand system
│   ├── layout.tsx        # Root layout with SEO metadata + JSON-LD
│   └── page.tsx          # Main page (assembles all sections)
├── components/
│   ├── Navbar.tsx        # Sticky nav with mobile drawer
│   ├── Hero.tsx          # Fullscreen hero with steam effect
│   ├── RokaMethod.tsx    # The Roka Method — 4-card editorial
│   ├── MenuSection.tsx   # Signature ramen with flip cards
│   ├── BuildBowl.tsx     # Interactive bowl configurator
│   ├── SidesDesserts.tsx # Sides, desserts, drinks
│   ├── Gallery.tsx       # Masonry gallery with provided photos
│   ├── Testimonials.tsx  # Reviews + marquee strip
│   ├── Location.tsx      # Map + hours + contact
│   ├── Footer.tsx        # Premium minimal footer
│   └── useInView.ts      # Scroll reveal hook
├── public/
│   └── images/           # Logo + 11 gallery photos
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── next.config.js
```

## Social & Contact

- **Instagram**: [roka.id](https://www.instagram.com/roka.id/)
- **WhatsApp**: +62 851-7303-8044
- **Google Maps**: Jl. Sidokabul No.8, Sorosutan, Kec. Umbulharjo, Yogyakarta 55182
- **Rating**: 4.8 ★ (11.076 reviews)

---

*Crafted with patience. Served with intention. — ロカ*
