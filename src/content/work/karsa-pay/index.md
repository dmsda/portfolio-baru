---
title: Karsa Pay
headline: Real-time fintech dashboard
summary: A fast payment dashboard and reconciliation API built for a growing fintech team, focused on transaction accuracy, speed, and easy daily workflows.
disciplines: [fullstack, api]
sector: Fintech
year: 2026
location: Jakarta
color: "#1B2FD0"
ink: light
cover: ./cover.jpg
coverAlt: Silver laptop on a cobalt blue plinth displaying the Karsa Pay fintech dashboard with clean charts and metrics
stills:
  - src: ./still-1.jpg
    alt: Karsa Pay API reliability snapshot highlighting 99.98% webhook uptime and 38 ms payout latency
results:
  - value: "99.98%"
    label: Payment webhook uptime
  - value: "38 ms"
    label: Average payout API response
  - value: "0"
    label: Duplicate transaction incidents
testimonial:
  quote: Dimas rebuilt our dashboard and cut load times from four seconds to under one. Our team could finally ship new features without fighting messy code.
  name: Raka Pratama
  role: Head of Product, Karsa Pay (sample client)
credits:
  - role: Architecture & Build
    name: Dimas Aditya
  - role: Stack
    name: Next.js, TypeScript, PostgreSQL
  - role: Note
    name: Demo case study
featured: true
order: 1
---

## The challenge

Operations staff were juggling payouts and webhook logs across three slow internal pages. Whenever a payment provider delayed a callback, reconciling numbers meant falling back to spreadsheets.

## The approach

I redesigned the PostgreSQL schema with row-level locking and idempotency keys on every payout request so double charges simply can’t happen. On the frontend, heavy queries moved to cursor-based pagination inside a clean, responsive dashboard built with Next.js and TypeScript.

## The outcome

Monitoring, transaction search, and live webhook logs now live in one fast workspace. Teams spot anomalies right away instead of waiting for end-of-day exports.
