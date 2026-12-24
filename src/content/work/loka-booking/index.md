---
title: Loka Trip
headline: Frictionless travel booking
summary: A mobile-first ticket booking platform and fast REST API featuring Redis seat locking and instant e-ticket generation.
disciplines: [ecommerce, api]
sector: Travel Tech
year: 2025
location: Yogyakarta
color: "#F5C518"
ink: dark
cover: ./cover.jpg
coverAlt: Two smartphones on a bold yellow background showing the Loka Trip digital boarding pass and instant route search UI
stills:
  - src: ./still-1.jpg
    alt: Loka Trip booking engine snapshot with sub-80 ms search API latency and Redis seat locking
results:
  - value: "<80 ms"
    label: p95 route search API latency
  - value: "+44%"
    label: Mobile booking conversion
  - value: "10 min"
    label: Automatic Redis seat hold TTL
testimonial:
  quote: Booking feels effortless now — from picking a route to getting the e-ticket — even during our busiest holiday weekends.
  name: Sari Dewi
  role: Product Manager, Loka Trip (sample client)
credits:
  - role: Backend & API
    name: Dimas Aditya
  - role: Stack
    name: Next.js, Node.js, Redis
  - role: Note
    name: Demo case study
featured: true
order: 4
---

## The challenge

During peak holiday rushes, two travelers could occasionally grab the same seat before payment completed, while e-ticket delivery lagged behind busy queues.

## The approach

I added atomic Redis seat holds with a ten-minute TTL and idempotent payment webhooks, paired with smart route caching so repeat searches stay blazing fast without hammering the main database.

## The outcome

Double-booked seats dropped to zero, and a simplified three-step mobile checkout lifted completed bookings by 44%.
