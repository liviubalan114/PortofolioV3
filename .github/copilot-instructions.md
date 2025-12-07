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
- **Collaborators**: Invite simonvanherweghe and vaernewijck as collaborators
- **Check collaborator invitations are accepted before each submission**

## Milestones
1. **Milestone 1 (COMPLETED & SUBMITTED)**: Basic mobile version, home & about pages, markdown collections, basic navigation
2. **Milestone 2 (COMPLETED & SUBMITTED)**: Styled and responsive design
3. **Milestone 3 (COMPLETED & SUBMITTED)**: Deployment with automated builds via GitHub Actions
4. **Milestone 4 (CURRENT)**: Final submission - polish everything + extras

## Current Status
- Working on: feature/content-text branch → will merge to milestone/4-final
- Site deployed at: https://liviubalan114.github.io/portofolio/
- Focus: Complete all M4 requirements + add extras for bonus points

## Milestone 3 Completed Features
- ✅ Configured `astro.config.mjs` with site and base path for GitHub Pages
- ✅ Created `.github/workflows/deploy.yml` for automatic CI/CD deployment
- ✅ Updated all navigation links to use `import.meta.env.BASE_URL`
- ✅ Implemented mobile-first global CSS (min-width queries, em values only)
- ✅ Created `ArtLayout.astro` - responsive two-column layout for art pieces
- ✅ Created `ProjectLayout.astro` - vertical hero-image layout for projects
- ✅ Added 10 art images with optimized display in markdown
- ✅ Added 24+ project images across all 8 projects
- ✅ Build successfully generates 18 pages with optimized WebP images
- ✅ All images automatically optimized by Astro (significant size reduction)
- ✅ Auto-deployment tested and working

## Milestone 4 - COMPLETE REQUIREMENTS CHECKLIST

### ✅ ALREADY COMPLETED
- [x] Two different content collections (`projects` + `art`) with markdown files
- [x] At least two Astro layouts (`ProjectLayout.astro` + `ArtLayout.astro`)
- [x] Responsive design (mobile-first, min-width queries, em values)
- [x] All navigation links use BASE_URL
- [x] Deployed to GitHub Pages with automated builds
- [x] GitHub Flow workflow (feature branches, pull requests)
- [x] About page with personal story

### 🔴 CRITICAL REQUIREMENTS (Must Complete for M4)

#### 1. Homepage Interactive JavaScript ❌ REQUIRED
**Requirement:** "Use a client-side JavaScript library of your choice to make your homepage just that little bit more interesting."
- [ ] Install client-side JS library (p5.js, GSAP, or ML5)
- [ ] Add interactive element to homepage (generative art header, animated background, particles, etc.)
- [ ] Import and initialize library in `index.astro`
- [ ] Make it visually interesting (not just js-confetti)

#### 2. Skills Content Collection ❌ REQUIRED
**Requirement:** "Provide an overview of your skills or tools that you have mastered. Use a content collection for this."
- [ ] Create `src/content/skills/` folder
- [ ] Add skills schema to `src/content/config.ts`
- [ ] Create markdown files for each skill (html.md, css.md, javascript.md, etc.)
- [ ] Update About page to use `getCollection('skills')` instead of hardcoded list

#### 3. Social Media/Links Component ❌ REQUIRED
**Requirement:** "We want at least one social media/links component"
- [ ] Create `src/components/` folder
- [ ] Create `SocialLinks.astro` component
- [ ] Add links (GitHub, LinkedIn, Email, etc.)
- [ ] Use component in BaseLayout or About page
- [ ] Make it reusable

#### 4. Contact CTA Component ❌ REQUIRED
**Requirement:** "We want at least one...contact me CTA"
- [ ] Create `ContactCTA.astro` component in `src/components/`
- [ ] Add "Contact Me" call-to-action (button/form/mailto link)
- [ ] Style it attractively
- [ ] Place on relevant pages (About, Homepage, or project pages)
- [ ] Make it reusable

#### 5. Real Content in Markdown Files ⚠️ NEEDS WORK
**Requirement:** "We want to see two different types of content collections...you are responsible for the actual content."
**Current Status:** All 14 markdown files have placeholder text
- [ ] Write real content for 8 project files:
  - [ ] data-to-archetype.md
  - [ ] echoes-of-marie.md
  - [ ] gymflow-wireframes.md
  - [ ] land-of-lost-and-found.md
  - [ ] shards-of-misfortune.md
  - [ ] submarine-escape.md
  - [ ] tales-of-terror.md
  - [ ] thrive-campaign.md
- [ ] Write real content for 6 art files:
  - [ ] dream-submerged.md
  - [ ] geisha-kimono.md
  - [ ] horse-skull.md
  - [ ] textile-final-project.md
  - [ ] traditional-dance.md
  - [ ] flower-for-mom.md

#### 6. Responsive Polish ⚠️ NEEDS IMPROVEMENT
**Requirement:** "You start mobile, but ultimately your entire website is responsive."
- [ ] Implement fluid typography (clamp() for responsive font-size)
- [ ] Better heading hierarchy and spacing
- [ ] Improved line-height and letter-spacing
- [ ] Better readability across all breakpoints (mobile, tablet, desktop)
- [ ] Consistent padding/margin scaling

#### 7. Layout & Design Improvements ⚠️ NEEDS POLISH
**Requirement:** "Finished look and feel - Does the project look finished? Attention to details?"
- [ ] Better visual hierarchy (sizes, weights, colors)
- [ ] Improved spacing consistency
- [ ] Better color scheme/branding
- [ ] Professional typography choices
- [ ] Polish all page layouts (home, about, project detail, art detail)
- [ ] Add visual interest (not just plain backgrounds)

### 🟡 EXTRAS FOR BONUS POINTS (4 pts available)
**Requirement:** "Do not just stick to the basic requirements; challenge yourself...show off all your bells and whistles with a blog post."

#### High Priority Extras (Easy Wins)
- [ ] **SEO Meta Tags** - Proper title, description, keywords on all pages
- [ ] **Open Graph Tags** - og:title, og:image, og:description for social sharing
- [ ] **Blog Post** - Document all extras implemented (REQUIRED to show them off!)
- [ ] **Dark/Light Mode Toggle** - Theme switcher component

#### Medium Priority Extras
- [ ] **GSAP Animations** - Page transitions, scroll animations
- [ ] **Performance Optimization** - Lazy loading, image optimization beyond Astro defaults
- [ ] **Accessibility Improvements** - ARIA labels, keyboard navigation, focus states
- [ ] **Better Navigation** - Mobile menu, active states
- [ ] **Code Syntax Highlighting** - For blog/project pages

#### Lower Priority Extras (Nice to Have)
- [ ] **Search Functionality** - Search through projects/art
- [ ] **Pagination** - For project/art lists
- [ ] **RSS Feed** - For blog/projects
- [ ] **Custom 404 Page**
- [ ] **Loading States/Transitions**

### 📊 COMPLETION STATUS SUMMARY
- **Critical Requirements:** 2/7 complete (29%)
- **Content Quality:** 0/14 real content (0%)
- **Layout/Responsive:** Functional but needs polish (50%)
- **Extras:** 0/? implemented (0%)

**Overall M4 Readiness: ~30%**

### 🎯 RECOMMENDED IMPLEMENTATION ORDER

**Phase 1: Critical Requirements (Week 1)**
1. Skills content collection (easiest, 1 hour)
2. Social media component (easy, 1 hour)
3. Contact CTA component (easy, 1 hour)
4. Homepage interactive JS (fun but takes time, 3-4 hours)

**Phase 2: Content & Polish (Week 2)**
5. Write real content for all markdown files (time-consuming, 4-6 hours)
6. Responsive typography improvements (2-3 hours)
7. Layout polish and visual design (3-4 hours)

**Phase 3: Extras (Week 3)**
8. SEO/OG tags (easy win, 1 hour)
9. Dark mode (impressive, 2-3 hours)
10. GSAP animations (if time allows, 2-4 hours)
11. Blog post documenting extras (required, 2 hours)
12. Final testing and bug fixes (2-3 hours)

## Deployment Knowledge
- **Build Process**: `npm run build` creates `/dist` folder with optimized HTML, CSS, JS
- **Base Configuration**: For nested paths (github.io/portofolio), set `base` in config
- **GitHub Pages**: Push files to repo → GitHub Actions builds → GitHub Pages serves
- **CI/CD**: Continuous Integration/Deployment - automate build and deploy on every push to main
- **Goal**: When main is updated, site automatically rebuilds and deploys

## Official Deployment Guide (Teacher's Instructions)

### Step-by-Step Deployment Process:

1. **Check Directory**: Verify you're in the project root with `pwd`

2. **Install Dependencies**: Run `npm install` to ensure all packages are installed

3. **Test Development**: Run `npm run dev` to verify everything works locally

4. **Build Project**: Run `npm run build` to create optimized production files in `/dist`

5. **Preview Build**: Run `npm run preview` to test the production build locally

6. **Configure Base Path**: 
   - Edit `astro.config.mjs`:
     ```javascript
     export default defineConfig({
       site: 'https://your-github-username.github.io',
       base: '/repository-name/',
     });
     ```
   - Update ALL internal links to use `import.meta.env.BASE_URL`:
     ```jsx
     <a href={`${import.meta.env.BASE_URL}/page`}>Link</a>
     ```

7. **Setup GitHub Actions**:
   - Create `.github/workflows/deploy.yml`
   - Follow [Astro's official GitHub Pages guide](https://docs.astro.build/en/guides/deploy/github/)
   - Workflow triggers on push to `main` branch

8. **Enable GitHub Pages**:
   - Repository Settings → Pages
   - Source: "GitHub Actions"

9. **Deploy**: Push to `main` branch to trigger automatic deployment

10. **Monitor**: Check "Actions" tab in GitHub to follow deployment progress

### Deployment URL Format:
`https://liviubalan114.github.io/portofolio/`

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

## Milestone 4 Final Rubric - Key Focus Areas
1. **Criteria Met (4 pts)**: Implement ALL requirements correctly
   - Homepage with client-side JS library (p5/GSAP/ML5)
   - About page with skills (using content collection)
   - Two different content collections (markdown)
   - At least two Astro layouts
   - Responsive (mobile-first, min-width queries, em values)
   - Reusable components (social media/links + "contact me" CTA)

2. **Astro Best Practices (4 pts)**: Use framework features properly
   - Components, layouts, SSG
   - **UP-TO-DATE approach** (glob loaders for content collections)
   - Follow Astro best practices

3. **Finished Look & Feel (4 pts)**: Professional polish
   - No malfunctions or errors
   - Attention to details
   - Everything works smoothly

4. **Git (4 pts)**: Proper version control
   - Decent amount of commits with good messages
   - Feature branches
   - GitHub Flow with pull requests

5. **Extras (4 pts)**: Go beyond requirements
   - Dark/light mode, code snippets, SEO/OG tags, search, pagination, RSS feed, etc.
   - Document extras in a blog post
