---
title: How to keep websites blazing fast on Cloudflare Edge
description: Practical ways to trim JavaScript, optimize images, improve Core Web Vitals, and ship faster Astro or React sites to Cloudflare.
date: 2026-11-18
category: craft
authors: [dimas-aditya]
cover: ./cover.jpg
coverAlt: Glasses in front of a code editor focused on web performance optimization
work: [nusa-commerce]
featured: true
---

Most slow websites aren’t held back by their host — they’re slowed down by extra weight that sneaks in during development. Here are the simplest wins that usually cut load times in half.

## Start with zero JavaScript by default

Content pages, landing pages, and product catalogs don’t need a heavy client framework just to render text and images. Serving static HTML directly from Cloudflare’s global edge feels instant on every phone. Save React hydration strictly for genuinely interactive islands like filters, carts, or booking pickers.

## Stay disciplined with images and fonts

Optimize images at build time into modern formats (`avif`/`webp`) with explicit width and height attributes so pages never jump around (zero CLS). Self-host only the `woff2` font weights you actually use — two clean files beat six external stylesheet requests every time.

## Let smart caching do the heavy lifting

Hashed build assets can safely live in the browser cache for a year, while HTML stays fresh with quick revalidation. Return visits feel instantaneous and your server bill stays remarkably tiny.
