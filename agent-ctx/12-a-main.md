# Task 12-a — Styling Detail Improvements

## Summary
Improved styling details across 7 components to better match YAVANĀ's luxury olive-gold palette.

## Changes Made

### WhatsAppButton.tsx
- Restyled from bright green (#25D366) to olive-gold palette (bg-olive, gold ring hover, olive/gold breathing glow)

### Navbar.tsx
- Added `navbar-grain` CSS class for subtle noise texture when scrolled
- Added gold left border (border-l-gold/80 border-l-[3px]) on Reserve button when not scrolled

### MenuSection.tsx
- Added `tab-underline-animated` + `tab-active` CSS classes for gold underline animation on active filter tab

### SocialSection.tsx
- Replaced Instagram icon watermark with LotusWatermark SVG component (5-petal lotus)

### Footer.tsx
- Added "Back to Top" button with lotus SVG icon, gold border, hover lift effect

### TestimonialsSection.tsx
- Added carousel-progress-track/fill below dot indicators on mobile

### StatsCounter.tsx
- Added periodic gold shimmer sweep (every 8s) on stat numbers via shimmer-pass-active CSS class

### globals.css
- Added: tab-underline-slide keyframe, .tab-underline-animated, shimmer-pass keyframe, .shimmer-pass-active, .luxury-badge, .navbar-grain, .carousel-progress-track, .carousel-progress-fill

## Lint Status
- ESLint clean ✅
- Dev server compiling successfully ✅
