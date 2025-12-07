---
title: "Building My Portfolio: Technical Implementation"
description: "A deep dive into the advanced features and optimizations I implemented for my portfolio site, including interactive animations, dark mode, SEO optimization, and more."
date: "2024-12-07"
---

## Overview

This portfolio was built using **Astro 5.16.2**, a modern static site generator that excels at content-driven websites. Beyond the basic requirements, I implemented numerous enhancements to create a polished, professional portfolio that stands out.

## Interactive p5.js Particle System

One of the most visually striking features is the **interactive particle constellation** on the homepage and gallery pages, built with **p5.js**.

### Key Features:
- **100 animated particles** with smooth movement
- **Constellation effect**: Particles connect with lines when within 150px of each other
- **Mouse interaction**: Particles flee from cursor within 150px radius
- **Dark mode support**: Particles automatically switch to lighter colors in dark mode

### Implementation:

```typescript
// src/scripts/particles.ts
import p5 from 'p5';

class Particle {
    constructor(p: p5) {
        const isDark = document.documentElement.classList.contains('dark');
        
        // Different color palettes for light/dark mode
        const colors = isDark ? [
            p.color(147, 197, 253, 200),  // Light blue
            p.color(196, 181, 253, 200),  // Light purple
            p.color(251, 207, 232, 200),  // Light pink
        ] : [
            p.color(102, 126, 234, 180),  // Blue-purple
            p.color(118, 75, 162, 180),   // Deep purple
            p.color(237, 100, 166, 180),  // Pink
        ];
        this.color = p.random(colors);
    }

    connectTo(p: p5, other: Particle) {
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
            const alpha = p.map(dist, 0, 150, 150, 0);
            p.stroke(118, 75, 162, alpha);
            p.strokeWeight(1.5);
            p.line(this.x, this.y, other.x, other.y);
        }
    }
}
```

## Dark/Light Mode Toggle

Implemented a **persistent theme switcher** that saves user preference to localStorage.

### Features:
- Sun/moon icon toggle
- Smooth transitions between themes
- Persists across page navigation
- System preference detection on first visit

### Implementation:

```javascript
// src/scripts/theme.ts
const themeToggle = document.getElementById("theme-toggle");
const html = document.documentElement;

// Load saved theme or use system preference
const savedTheme = localStorage.getItem("theme");
const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
const initialTheme = savedTheme || (systemPrefersDark ? "dark" : "light");

html.classList.toggle("dark", initialTheme === "dark");

themeToggle?.addEventListener("click", () => {
    const isDark = html.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
});
```

### CSS Implementation:

```css
/* Dark mode variables */
html.dark body {
    background-color: #0f172a;
    color: #e2e8f0;
}

html.dark a {
    color: #7dd3fc;
}

html.dark #particle-canvas {
    background: linear-gradient(135deg, #0d0950 0%, #1a1a4d 100%);
}
```

## Responsive Hamburger Menu

Created a **mobile-first navigation** that adapts to screen size with proper accessibility.

### Features:
- Hamburger menu on mobile (<768px)
- Normal navigation on tablet and desktop
- ARIA attributes for screen readers
- Smooth transitions

### Implementation:

```astro
<!-- src/components/Menu.astro -->
<button 
    aria-expanded="false" 
    aria-controls="main-menu" 
    class="menu"
>
    Menu
</button>
```

```javascript
// src/scripts/menu.js
const menuButton = document.querySelector(".menu");
const nav = document.querySelector("nav");

menuButton?.addEventListener("click", () => {
    const expanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!expanded));
});
```

```css
/* Mobile: Show hamburger, hide nav links */
.nav-links {
    display: none;
}

nav:has(.menu[aria-expanded="true"]) .nav-links {
    display: flex;
    flex-direction: column;
}

/* Tablet+: Show nav links, hide hamburger */
@media (min-width: 48em) {
    .menu {
        display: none;
    }
    .nav-links {
        display: flex;
        flex-direction: row;
    }
}
```

## SEO & Social Media Optimization

Comprehensive **meta tags** for search engines and social media platforms.

### Implementation:

```astro
<!-- src/layouts/BaseLayout.astro -->
<head>
    <!-- Primary Meta Tags -->
    <title>{title}</title>
    <meta name="title" content={title} />
    <meta name="description" content={description} />
    <meta name="keywords" content="web design, UX/UI, portfolio, devine, graphic design" />
    
    <!-- Open Graph / Facebook -->
    <meta property="og:type" content="website" />
    <meta property="og:url" content={canonicalURL} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:image" content={new URL(image, siteUrl)} />
    
    <!-- Twitter -->
    <meta property="twitter:card" content="summary_large_image" />
    <meta property="twitter:url" content={canonicalURL} />
    <meta property="twitter:title" content={title} />
    <meta property="twitter:description" content={description} />
    <meta property="twitter:image" content={new URL(image, siteUrl)} />
    
    <!-- Canonical URL -->
    <link rel="canonical" href={canonicalURL} />
</head>
```

### robots.txt:

```
User-agent: *
Allow: /

Sitemap: https://liviubalan114.github.io/portofolio/sitemap.xml
```

## RSS Feed

Implemented an **RSS feed** for projects and art using Astro's content collections.

### Implementation:

```typescript
// src/pages/rss.xml.ts
import rss from "@astrojs/rss";
import { getCollection } from "astro:content";

export async function GET(context) {
    const projects = await getCollection("projects");
    const art = await getCollection("art");
    const items = [...projects, ...art].sort(
        (a, b) => new Date(b.data.date).valueOf() - new Date(a.data.date).valueOf()
    );

    return rss({
        title: "Balan Liviu Portfolio",
        description: "Projects and art from Balan Liviu",
        site: context.site,
        items: items.map((item) => ({
            title: item.data.title,
            description: item.data.description,
            link: `/${item.collection}/${item.id}`,
            pubDate: new Date(item.data.date),
        })),
    });
}
```

## Custom Typography

Integrated **Google Fonts** with system font fallbacks for optimal performance.

```astro
<!-- DM Serif Text for headings -->
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=DM+Serif+Text:ital@0;1&display=swap" rel="stylesheet" />
```

```css
h1, h2, h3 {
    font-family: "DM Serif Text", serif;
}

body {
    font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}
```

## Previous/Next Navigation

Added **content navigation** to browse through projects and art pieces sequentially.

### Implementation:

```astro
// src/pages/projects/[slug].astro
export async function getStaticPaths() {
    const projects = await getCollection("projects");
    
    return projects.map((project, index) => ({
        params: { slug: project.id },
        props: {
            project,
            prevProject: index > 0 ? projects[index - 1] : null,
            nextProject: index < projects.length - 1 ? projects[index + 1] : null,
        },
    }));
}

<nav class="content-nav">
    {prevProject && (
        <a href={`/projects/${prevProject.id}`}>
            <span>←</span>
            <span>{prevProject.data.title}</span>
        </a>
    )}
    {nextProject && (
        <a href={`/projects/${nextProject.id}`}>
            <span>{nextProject.data.title}</span>
            <span>→</span>
        </a>
    )}
</nav>
```

## Responsive Design

**Mobile-first approach** with em-based breakpoints for accessibility.

### Key Principles:
- All measurements in `rem` units (converted from px)
- Only `min-width` media queries
- Breakpoints in `em` units: `48em` (768px), `64em` (1024px)
- Responsive images: `max-width: 100%; height: auto;`

```css
/* Mobile first */
body {
    padding: 1rem;
    font-size: 1rem;
}

/* Tablet */
@media (min-width: 48em) {
    body {
        padding: 2rem;
    }
}

/* Desktop */
@media (min-width: 64em) {
    .project-detail {
        max-width: 60rem;
    }
}
```

## Performance Optimizations

- **Image optimization**: Astro automatically converts images to WebP format
- **Code splitting**: JavaScript loaded only when needed
- **Static site generation**: All pages pre-rendered at build time
- **Lazy loading**: Images load as user scrolls

## Accessibility Features

- **Semantic HTML**: Proper heading hierarchy
- **ARIA labels**: Screen reader support for interactive elements
- **Keyboard navigation**: All functionality accessible via keyboard
- **Color contrast**: WCAG AA compliant color combinations
- **Focus states**: Clear visual indicators for focused elements

## GitHub Actions CI/CD

Automated deployment pipeline that builds and deploys on every push to main.

```yaml
# .github/workflows/deploy.yml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm install
      - run: npm run build
      - uses: actions/upload-pages-artifact@v1
        with:
          path: ./dist
```

## Content Collections

Organized content with **TypeScript schemas** for type safety.

```typescript
// src/content/config.ts
import { defineCollection, z } from "astro:content";

const projects = defineCollection({
    type: "content",
    schema: z.object({
        title: z.string(),
        description: z.string(),
        date: z.string(),
    }),
});

export const collections = { projects, art, skills };
```

## Conclusion

Building this portfolio was a learning experience in implementing modern web features beyond the basic requirements. I focused on creating interactive elements, ensuring accessibility, and optimizing for both users and search engines.

**Technologies used:**
- Astro 5.16.2
- p5.js for animations
- TypeScript for type safety
- CSS custom properties for theming
- GitHub Actions for CI/CD

**Total commits:** 90+  
**Lines of code:** ~2000+
