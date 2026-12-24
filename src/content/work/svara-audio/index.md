---
title: Svara FM
headline: Offline-ready web audio player
summary: A lightweight Progressive Web App for streaming and saving podcast episodes right in the browser, powered by Cloudflare R2.
disciplines: [frontend, api]
sector: Media & Audio
year: 2024
location: Jakarta
color: "#5B21B6"
ink: light
cover: ./cover.jpg
coverAlt: Matte black laptop and headphones on deep violet plinths displaying the Svara FM audio waveform player
stills:
  - src: ./still-1.jpg
    alt: Svara FM technical snapshot showcasing a 42 KB gzipped bundle and full offline playback
results:
  - value: "42 KB"
    label: Core gzipped app bundle
  - value: "100%"
    label: Episodes ready offline
  - value: "24/7"
    label: Edge HTTP range streaming
credits:
  - role: Full-Stack Developer
    name: Dimas Aditya
  - role: Stack
    name: TypeScript, PWA, Cloudflare R2
  - role: Note
    name: Demo case study
featured: false
order: 6
---

## The challenge

Listeners kept losing playback on spotty commuter networks, and nobody wanted to install a full native app just to hear one favorite podcast series.

## The approach

I built a browser-first audio player using the Media Session API for lock-screen controls, streaming audio from Cloudflare R2 with HTTP Range Requests and caching saved episodes cleanly inside a Service Worker.

## The outcome

Anyone can tap a shared link and press play within seconds — then keep listening seamlessly even after stepping onto a subway or flight.
