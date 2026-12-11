# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** recruiters and tech leads hiring a developer, judging whether Kilian Audroin is worth an interview.
- **Secondary:** freelance clients. When the two conflict, recruiters win; the freelance offer has its own site (Vente de sites web).

## Product Purpose

Kilian Audroin's full-stack developer portfolio, live at `https://kilian-au.fr/portfolio/`. It shows the work and the person behind it. Success is an interview.

## Positioning

From esports coach to developer: the rigor and team leadership of coaching professional teams, now applied to code. Two French league (LFL) titles in 2022 back it up.

## Operating Context

- **Pages:** home, project list, one page per project, About, 404.
- **Two home layouts:** a bento grid from 600px up; below that, a full-screen snap-scrolling feed (intro, one screen per project, contact).
- **Contact routes:** email, CV, LinkedIn, GitHub, on the home page. The CV is also linked from About.

## Capabilities and Constraints

- Angular front-end only, no API. Projects come from `portfolio/public/files/projects.json`.
- Served under `/portfolio/`, behind Caddy on a VPS.
- **Open:** which projects to feature, and what their pages say (`TODO.md`).
- **Open:** a CV that is easy to tailor per job posting (`TODO.md`).

## Brand Commitments

- **Name:** Kilian Audroin.
- **Language:** the site, its metadata and the CV are in French.
- **Color:** yellow is the portfolio's recognizable color.
- **Videos lead:** each project is shown first through its landscape and vertical videos.

## Evidence on Hand

- **Four projects** with videos and screenshots, in `portfolio/public/videos/<slug>/` and `portfolio/public/images/<slug>/`:
  - Sport Challenge Police 54: live site with Stripe payment, public repository.
  - PS5Kitsune: desktop app, public releases.
  - pr-description: Claude Code plugin, public repository.
  - Vente de sites web: freelance showcase site, linked to `kilian-au.fr`; `projects.json` says it is not online yet.
- **Technologies (from Kilian, December 2026):** mainly WinDev and .NET/Angular; Symfony/PHP as well. WinDev is the language of the current apprenticeship.
- **Current situation:** apprentice developer (alternance) at Partenaires Sociaux, a payroll software publisher in Rodange, since August 2026: helps build new WinDev modules (recently, importing employees and companies from an Excel template), fixes customer issues and adds requested features. Studying full-stack application design and development at MEWO in Metz (RNCP, bac+3). Earned the bac+2 RNCP web developer qualification in May 2026.
- **Freelance result (CV only):** for Antibug Solutions, fixed 300+ N+1 SQL queries, cutting loading from over 10 s to 300 ms.
- **Esports record:** coach from 2018 to 2023 for TPAA, LDLC, OL and Solary; two LFL titles and a second place at the European (EMEA) tournament in 2022.
- **Photos:** `paris-stage-wide.webp` (stage) and `profile-pic-ki-small.webp` (portrait), in `portfolio/public/images/`.
- **CV:** `portfolio/public/files/CV-Audroin-Kilian-2026-FR.pdf`, built from `portfolio/cv/cv.html` with `npm run cv`.
- **Absent, never invent:** testimonials, client quotes, traffic or revenue figures.

## Product Principles

1. **Recruiters first.** Every page helps someone decide on an interview.
2. **The coaching past is an asset.** It is the reason to remember Kilian, and never something to play down.
3. **Show the work moving.** A project's video comes before its text.
4. **Claim only what is real.** Every skill or result traces back to a project, the CV or the coaching record.

## Accessibility & Inclusion

WCAG AA is a standing requirement, including 4.5:1 text contrast (over videos too), full keyboard access and reduced motion support.
