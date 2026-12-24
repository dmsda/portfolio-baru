---
title: Nusa Store
headline: Sub-second headless storefront
summary: A blazing-fast headless e-commerce storefront powered by Astro and Cloudflare Workers, turning mobile visitors into buyers with zero bloat.
disciplines: [ecommerce, performance]
sector: E-Commerce
year: 2026
location: Bandung
color: "#0E0D0C"
ink: light
cover: ./cover.jpg
coverAlt: Dark desktop monitor and smartphone showcasing the minimalist Nusa Store headless storefront with warm amber lighting
stills:
  - src: ./still-1.jpg
    alt: Nusa Store performance card showing 0.8s LCP and 99/100 mobile Lighthouse score
results:
  - value: "0.8s"
    label: Mobile Largest Contentful Paint
  - value: "99/100"
    label: Lighthouse performance score
  - value: "+58%"
    label: Checkout conversion lift
testimonial:
  quote: Moving off our old bloated theme to an Astro storefront made the whole shop feel instant — even on spotty mobile data.
  name: Nadia Kusuma
  role: Co-Founder, Nusa Store (sample client)
credits:
  - role: Frontend & Edge
    name: Dimas Aditya
  - role: Stack
    name: Astro, React, Cloudflare Workers
  - role: Note
    name: Demo case study
featured: true
order: 2
---

## The challenge

The original store shipped dozens of heavy scripts and unoptimized images, taking over four seconds to appear on phones. Bounce rates spiked every time a new collection dropped.

## The approach

Product catalog and detail pages now render as crisp static HTML via Astro, shipping almost zero JavaScript. Cart actions and live stock updates run in focused React islands connected to payment webhooks on Cloudflare Workers.

## The outcome

Page loads dropped under one second worldwide, launch-day traffic spikes stopped hurting the server, and the marketing team still manages products effortlessly without touching code.
