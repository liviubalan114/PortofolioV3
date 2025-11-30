# Copilot Instructions for Portfolio Project

## Project Overview
This is a portfolio website for Balan Liviu, a Devine student, built with Astro 5.16.2.

## Student Information
- Name: Balan Liviu
- Program: Devine (Second Year)
- Course: Web3 Assignment

## Project Structure
- Portfolio showcases two content types:
  1. **Art School Portfolio** - art pieces (dream-submerged, geisha-kimono, horse-skull, textile-final-project, traditional-dance)
  2. **Devine Projects** - project work (data-to-archetype, echoes-of-marie, gymflow-wireframes, land-of-lost-and-found, shards-of-misfortune, submarine-escape, tales-of-terror, thrive-campaign)

## Technical Requirements
- Framework: Astro (no Tailwind CSS allowed)
- Content: Two different content collections using markdown files
- Layouts: At least two Astro layouts
- Components: Reusable components including social media/links component + "contact me" CTA
- Responsive: Mobile-first approach, fully responsive
- Client-side JS: Use a library (p5, GSAP, ML5, etc.) for homepage interactivity

## Git Workflow
- Repository: https://github.com/liviubalan114/portofolio
- Use GitHub Flow: work on feature branches, merge into main
- For milestones: create branch `milestone/[number]-[name]`
- Branch naming: milestone/1-basics, milestone/2-responsive, milestone/3-deployment, milestone/4-final
- After milestone deadline: no further changes to that milestone branch
- **Important: Make frequent, meaningful commits**

## Milestones
1. **Milestone 1 (COMPLETED)**: Basic mobile version, home & about pages, markdown collections, basic navigation
2. **Milestone 2 (COMPLETED)**: Styled and responsive design
3. **Milestone 3 (CURRENT)**: Deployment with automated builds via GitHub Actions
4. **Milestone 4**: Final submission with all extras

## Current Status
- Working on: milestone/3-deployment branch
- Goal: Deploy site online with automatic builds when main is updated
- Deployment URL format: https://liviubalan114.github.io/portofolio/

## Coding Standards
- No Tailwind CSS
- Use semantic HTML
- Responsive CSS (mobile-first):
  - **Only use min-width media queries** (mobile first approach)
  - **Only use (r)em values for media queries**, never px
  - Avoid unnecessary media queries
- Clean, reusable components
- Proper SEO meta tags and OG tags
- Use modern Astro features (Content Collections with glob loaders)

## Commit Strategy
Make commits after each meaningful step to show clear progress in git history.
