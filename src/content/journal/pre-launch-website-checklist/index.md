---
title: A friendly pre-launch SEO & QA checklist for new sites
description: Six quick checks that prevent costly launch-day bugs — from canonical URLs and Open Graph previews to 404 handling on Cloudflare.
date: 2026-07-12
category: studio
authors: [dimas-aditya]
cover: ./cover.jpg
coverAlt: Two developers reviewing code side by side before deploying a web application
work: [loka-booking]
---

Launches rarely stumble over big headline features. It’s almost always the small overlooked details — a staging canonical URL, a missing social preview card, or a confusing 404 page — that steal the spotlight.

## Before you hit deploy

- Confirm `siteUrl`, `sitemap-index.xml`, and `robots.txt` all point to your live domain (`https://dimasaditya.cv/`).
- Check that Cloudflare serves your custom `404.html` page with a proper 404 status code.
- Test key flows on a real phone, a slower connection, and keyboard-only navigation.
- Preview Open Graph cards, headings (`h1` hierarchy), meta descriptions, and contrast on both desktop and mobile.

Running through this list takes fifteen minutes and saves hours of frantic post-launch fixes once your link starts making the rounds.
