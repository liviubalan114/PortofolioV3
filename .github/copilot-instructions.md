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
1. **Milestone 1 (COMPLETED)**: Basic mobile version, home & about pages, markdown collections, basic navigation
2. **Milestone 2 (COMPLETED)**: Styled and responsive design
3. **Milestone 3 (CURRENT)**: Deployment with automated builds via GitHub Actions
4. **Milestone 4**: Final submission with all extras

## Current Status
- Working on: milestone/3-deployment branch (READY TO SUBMIT)
- Goal: Deploy site online with automatic builds when main is updated
- Deployment URL format: https://liviubalan114.github.io/portofolio/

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
