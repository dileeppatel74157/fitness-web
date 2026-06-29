# AURUM Athletics — Luxury Fitness Experience

A premium, members-only fitness website built with **Next.js 15**, **React 19**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **GSAP**, and **Lenis** smooth scrolling.

---

## Features

✓ **14 fully-animated sections**: Hero, About, Why Choose Us, Programs, Trainers, Membership, Facilities, Testimonials, Before/After Slider, Gallery, Mobile App, Blog, FAQ, CTA, Footer  
✓ **Cinematic hero** with gold-lit imagery, floating gradient blobs, and scroll indicator  
✓ **Custom luxury cursor** (magnetic ring + dot) on desktop  
✓ **Lenis smooth scroll** with anchor link support  
✓ **Scroll progress bar** (gold gradient)  
✓ **Magnetic button hover** micro-interactions  
✓ **Animated counters** in About section  
✓ **Draggable Before/After slider** in Transformation section  
✓ **Testimonial carousel** with manual controls  
✓ **Accordion FAQ** with smooth expand/collapse  
✓ **Masonry gallery** (Pinterest-style columns)  
✓ **WhatsApp floating button** (concierge CTA)  
✓ **Glass morphism cards** with hover glows  
✓ **Premium typography**: Cormorant Garamond (display), Inter, Plus Jakarta Sans  
✓ **Black + gold luxury palette** (#050505, #D4AF37)  
✓ **Real Unsplash imagery** (dark, editorial, fitness-focused)  
✓ **Fully responsive** (mobile, tablet, desktop, ultra-wide)  
✓ **Accessibility**: reduced-motion support, semantic HTML, ARIA labels  
✓ **Performance**: Next.js Image optimization, lazy loading, code splitting  

---

## Install & Run

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:3000)
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout + fonts
│   ├── page.tsx            # Home page (all sections)
│   └── globals.css         # Tailwind + custom utilities
├── components/
│   ├── providers/
│   │   └── SmoothScroll.tsx    # Lenis wrapper
│   ├── ui/
│   │   ├── Cursor.tsx          # Custom magnetic cursor
│   │   ├── ScrollProgress.tsx  # Gold progress bar
│   │   ├── Magnetic.tsx        # Magnetic hover wrapper
│   │   ├── Reveal.tsx          # Scroll-triggered fade-in
│   │   ├── Counter.tsx         # Animated number counter
│   │   └── WhatsAppButton.tsx  # Floating concierge CTA
│   └── sections/
│       ├── Navbar.tsx
│       ├── Hero.tsx
│       ├── About.tsx
│       ├── WhyChooseUs.tsx
│       ├── Programs.tsx
│       ├── Trainers.tsx
│       ├── Membership.tsx
│       ├── Facilities.tsx
│       ├── Testimonials.tsx
│       ├── Transformation.tsx  # Before/After slider
│       ├── Gallery.tsx
│       ├── MobileApp.tsx
│       ├── Blog.tsx
│       ├── FAQ.tsx
│       ├── CTA.tsx
│       └── Footer.tsx
└── lib/
    ├── fonts.ts            # Google Fonts config
    └── data.ts             # All content + Unsplash images
```

---

## Customization

### Change Brand & Content
Edit **`src/lib/data.ts`** — all text, images, pricing, coaches, programs, testimonials, FAQs.

### Colors
Edit **`tailwind.config.ts`** — `colors.ink`, `colors.gold`, `colors.silver`.

### Typography
Edit **`src/lib/fonts.ts`** — swap Google Fonts. Then update **`tailwind.config.ts`** `fontFamily`.

### Add/Remove Sections
Edit **`src/app/page.tsx`** — import/export sections as needed.

---

## Performance Notes

- **Lighthouse**: Target 90+ (Performance, Accessibility, Best Practices, SEO)
- **Images**: Next.js `<Image>` with `fill`, `sizes`, `priority` (hero only), AVIF/WebP
- **Fonts**: `display: swap` prevents layout shift
- **Animations**: `prefers-reduced-motion` respected everywhere
- **Smooth Scroll**: Lenis skipped entirely if user prefers reduced motion

---

## Tech Stack

- **Framework**: Next.js 15.1 (App Router, React 19)
- **Language**: TypeScript 5.7
- **Styling**: Tailwind CSS 3.4
- **Animation**: Framer Motion 11.11, GSAP 3.12
- **Scroll**: Lenis 1.1
- **Icons**: Lucide React 0.460
- **Image Source**: Unsplash (royalty-free, dark/editorial fitness)

---

## Deployment

Deploy to **Vercel** (zero config):

```bash
npx vercel
```

Or push to GitHub and connect the repo in the Vercel dashboard.

---

## License

This is a custom build. Use it as a template for your own luxury fitness brand. Replace all content, imagery, and branding before going live.

---

**Built with precision.** 🏋️‍♂️✨
