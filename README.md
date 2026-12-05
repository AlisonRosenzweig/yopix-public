# YoPix (Personal Fork) — 16×16 Yoto Pixel Art Creator

A streamlined, 100% client-side fork of [YoPix](https://github.com/trywait/yopix-public) (MIT License) hosted on GitHub Pages—no backend or API keys required.

## Live Site

https://alisonrosenzweig.github.io/yopix-public/

## Features

- **Photo to 16×16 Pixel Art**: Upload a photo, crop to square, choose an auto color count (`2`–`256`) or snap to a premade palette, then edit individual pixels.
- **Emoji to 16×16 Pixel Art**: Search categorized emojis or type/paste any emoji from your OS/iPhone keyboard, preview at 16×16, convert, and edit manually.
- **Blank 16×16 Canvas**: Start drawing from scratch with a Yoto-friendly starter palette.
- **Premade Color Palettes**: Switch palettes during conversion or editing—including **Yoto LED Brights** (no pure black, tuned for Yoto's RGB LED matrix), **PICO-8 (16)**, **Sweetie 16**, **DawnBringer 16**, **Endesga 32**, and **Bedtime / Night**.
- **Desktop & iPhone/Touch Pixel Editor**: Brush, flood-fill bucket, eraser, eyedropper, RGBA color picker, undo/redo, and smooth pointer/touch drag-painting (`touch-action: none`).
- **True 16×16 PNG Export**: Downloads ready-to-upload `16×16` PNG icons for Yoto MYO cards.

## Local Development

```bash
npm install
npm run dev
```

## Static Deployment (GitHub Pages)

Pushing to `custom/personal` automatically builds the static Next.js export (`./out`) and deploys to GitHub Pages via `.github/workflows/deploy.yml`.
