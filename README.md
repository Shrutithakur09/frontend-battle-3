# AI Automation Platform - Landing Page

A premium SaaS landing page built with Next.js 16, React 19, and Tailwind CSS. Features a matrix-driven pricing system, responsive bento-to-accordion layout, and enterprise-grade design.

## Features

- **Dynamic Multi-Currency Pricing**: INR, USD, EUR with annual 20% discount
- **Zero Re-render State Isolation**: Currency/billing changes update only text nodes
- **Responsive Design**: Bento grid (desktop) → Accordion (mobile) with smooth transitions
- **Premium Animations**: 150-200ms micro-interactions, <500ms entry animations
- **Semantic HTML**: Proper structure for SEO with meta tags and accessibility
- **Enterprise Design**: 6-color palette (Forsythia, Deep Saffron, Nocturnal, Oceanic Noir, Arctic Powder, Mystic Mint)
- **13 SVG Assets**: All icons properly integrated and optimized
- **TypeScript**: Full type safety throughout the codebase

## Tech Stack

- Next.js 16 with Turbopack
- React 19
- Tailwind CSS v4
- TypeScript
- No external component libraries (Shadcn, Radix, Framer Motion)

## Getting Started

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

Visit `http://localhost:3000` to see the application.

## Project Structure

```
.
├── app/
│   ├── layout.tsx          # Root layout with fonts and metadata
│   ├── page.tsx            # Main landing page
│   └── globals.css         # Global styles and design tokens
├── components/
│   ├── Hero.tsx            # Hero section with gradient text
│   ├── Features.tsx        # Feature cards section
│   ├── BentoAccordion.tsx  # Responsive bento-accordion layout
│   ├── PricingMatrix.tsx   # Dynamic pricing component
│   └── Footer.tsx          # Footer section
├── lib/
│   └── pricing-config.ts   # Pricing matrix configuration
├── public/
│   └── svg/                # 13 SVG icon assets
├── package.json
├── next.config.js
├── tailwind.config.js
└── tsconfig.json
```

## Color Palette

- **Forsythia**: #FFC801 (Bright Yellow)
- **Deep Saffron**: #FF9932 (Orange)
- **Nocturnal**: #114C5A (Dark Teal)
- **Oceanic Noir**: #172B36 (Navy)
- **Arctic Powder**: #F1F6F4 (Light Cyan)
- **Mystic Mint**: #D9E8E2 (Soft Mint)

## Typography

- **Headers**: JetBrains Mono
- **Body**: Inter

## Performance

- Entry animations: <500ms
- Micro-interactions: 150-200ms
- Layout transitions: 300-400ms
- Zero CLS (Cumulative Layout Shift)
- LCP: <2.5s

## License

MIT
