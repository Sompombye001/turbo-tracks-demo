# Turbo Tracks

The Gambia's first premium go-kart racing experience — a Next.js 15 (App Router) + TypeScript + Tailwind CSS homepage.

## Stack

- **Next.js 15** (App Router, React 19)
- **TypeScript**
- **Tailwind CSS** with a custom design-token theme (Turbo Red, ink, yellow accent)
- **next/font** for Bebas Neue, Inter, and Sora
- **next/image** for optimized images (currently pointed at Unsplash placeholders — swap for real brand photography before launch)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for production

```bash
npm run build
npm run start
```

## Project structure

```
app/
  layout.tsx       Root layout, fonts, metadata
  page.tsx          Assembles all homepage sections
  globals.css       Base styles, reveal-on-scroll + reduced-motion rules
components/
  Header.tsx        Sticky nav, frosts on scroll, active-link tracking
  Hero.tsx          Split hero, floating stat cards, animated counters
  Why.tsx           4-card "Why Turbo Tracks" grid
  Events.tsx        Upcoming events cards
  Pricing.tsx       5-min / 10-min pricing cards
  Gallery.tsx        Masonry gallery with video thumbnails
  Testimonials.tsx  Driver testimonials
  Location.tsx      Embedded Google Map + contact details
  Footer.tsx        Nav, newsletter signup, socials
  Reveal.tsx        Scroll-triggered fade/slide-up wrapper (client)
  Counter.tsx        Animated number counter (client)
  Magnetic.tsx       Magnetic button hover effect (client)
```

## Before launching

- [ ] Replace all Unsplash placeholder images with real Turbo Tracks photography
- [ ] Replace the Google Maps query in `components/Location.tsx` with the exact
      coordinates / Place ID for GCCI Trade Fair Grounds
- [ ] Update phone number, social links, and opening hours
- [ ] Wire up the "Book Now" / "Book Your Race" buttons and newsletter form to a
      real booking system or form handler
- [ ] Add a favicon and Open Graph image in `app/` (`icon.png`, `opengraph-image.png`)
