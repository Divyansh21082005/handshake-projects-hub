# Handshake AI — Project Discovery & Qualification Hub

A focused prototype that helps students discover AI projects and understand their eligibility before applying.

**Live Demo:** https://handshake-projects-hub.vercel.app/  
**Data:** All personas, project records, applications, and figures are 100% made-up.

## What This Prototype Does & How to Run It

Handshake AI’s logged-in `Projects` dashboard can hit a dead end: “No current projects / No opportunities right now.” Open project listings also may not tell students whether they are eligible or what qualifier is required before clicking Apply.

This prototype brings discovery and qualification into the `Projects` screen with embedded search and Domain, Degree, and Readiness filters; transparent eligibility checklists in a slide-over drawer; an interactive two-question mini qualifier that unlocks projects live; one-click application tracking across `Current | Applied | Past`; Rubrics Academy links to projects that need a qualifier; and a live two-persona switcher for Maya Lin and Dr. Arjun Patel.

```bash
npm install
npm run dev
npm run build
```

## AI Tools Used & Agent Rules

**Tools:** OpenAI Codex (React component scaffolding, CSS styling, and iterative UI polish) and Gemini (product scoping, visual side-by-side audits, and edge-case checks).

Rules followed when working with an agent:

- Scope strictly to one screen and one end-to-end flow instead of redesigning the entire app.
- Never supply real student, recruiter, or personal account data; use 100% invented personas and figures.
- Audit rendered UI side-by-side against the real product and verify every change with manual click-throughs plus `npm run build`.

## One AI Output I Changed / Threw Out — and Why

The initial AI-generated version displayed “No current projects” alongside non-zero weekly activity (`$142.50` weekly balance, `6` tasks, `4h 15m`). It also added extra marketing subtitles (“A GOOD PLACE TO START”, “Your work, your way”) and placed icons next to `Projects / Payments / Referrals` that do not exist in Handshake AI. I removed the extra copy and icons and aligned weekly metrics to `$0.00 / 0 / 0m`, while keeping `$1,260.00` Total Paid consistent with Maya’s two completed `Past` projects. This made the data logic and minimalist layout closer to the real screen.

## One Code Architecture Choice — and Why

Eligibility is computed in the pure helper `src/utils/eligibility.js`, while demo application and qualifier state is stored per persona in `localStorage`. Readiness badges are not hardcoded in `mockData.js`: degree match, skill overlap, and qualifier gate are computed from the active persona versus each project’s requirements. Switching between Maya Lin (B.S. Computer Science) and Dr. Arjun Patel (Ph.D. Computational Biology) therefore updates eligibility and graduate-only projects without duplicating project records.

## Assumptions Made

- All personas, payouts, applications, and project records are completely invented; no backend or real Handshake account is connected.
- The two-question mini qualifiers simulate a real assessment flow; production scoring and application submission would be validated server-side.
- Other sidebar destinations (`AI Skills Studio`, `Showcase`, `Payments`, `Referrals`) are kept for authentic navigation context and intentionally show a scope notice rather than full views.
