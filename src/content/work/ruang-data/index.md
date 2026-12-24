---
title: Ruang Data
headline: Live warehouse analytics
summary: A real-time inventory and logistics web app tracking over 12,000 SKUs across four warehouses with React, TypeScript, and WebSockets.
disciplines: [frontend, fullstack, performance]
sector: Logistics SaaS
year: 2025
location: Surabaya
color: "#146C43"
ink: light
cover: ./cover.jpg
coverAlt: Ruang Data logistics dashboard displaying live SKU metrics, daily throughput bar chart, and warehouse hub status on emerald green
stills:
  - src: ./still-1.jpg
    alt: Ruang Data architecture highlights showing 18 ms WebSocket sync and 42 ms indexed database queries
results:
  - value: "18 ms"
    label: Live WebSocket sync latency
  - value: "12,480"
    label: Active SKUs tracked live
  - value: "42 ms"
    label: Query speed after indexing
testimonial:
  quote: Our warehouse team used to hit refresh all day. Now every stock movement updates automatically across every branch.
  name: Bagas Wijaya
  role: Operations Lead, Ruang Data (sample client)
credits:
  - role: Web Engineering
    name: Dimas Aditya
  - role: Stack
    name: React, TypeScript, WebSocket
  - role: Note
    name: Demo case study
featured: true
order: 3
---

## The challenge

Inventory counts between four regional warehouses drifted out of sync by several minutes, leading to manual recalculations and accidental overselling.

## The approach

I built a scoped WebSocket feed to stream stock changes instantly alongside virtualized tables that scroll smoothly at 60 fps with thousands of rows. Re-indexing core reporting queries brought response times down from 380 ms to 42 ms.

## The outcome

Every branch now shares a single live view of stock levels, with streaming CSV exports that never freeze the browser tab.
