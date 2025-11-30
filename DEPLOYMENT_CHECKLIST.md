# Milestone 3 Deployment Checklist

## ✅ Completed Steps

### 1. Directory Check
- [x] Working in correct project directory: `/Users/liviub/Documents/Second year/Web3/Assignment/my-portofolio`

### 2. Dependencies
- [x] All dependencies installed via `npm install`
- [x] Development server tested with `npm run dev`

### 3. Build Configuration
- [x] Production build successful with `npm run build`
- [x] Build generates 18 pages successfully
- [x] All 30 images optimized to WebP format
- [x] Preview tested with `npm run preview`

### 4. Base Path Configuration
- [x] `astro.config.mjs` configured:
  - site: `https://liviubalan114.github.io`
  - base: `/portofolio`
- [x] All navigation links updated in `BaseLayout.astro`
- [x] All project links use `import.meta.env.BASE_URL`
- [x] All art links use `import.meta.env.BASE_URL`
- [x] No hardcoded internal paths found

### 5. GitHub Actions Workflow
- [x] Created `.github/workflows/deploy.yml`
- [x] Workflow triggers on push to `main`
- [x] Uses `withastro/action@v3` for build
- [x] Uses `actions/deploy-pages@v4` for deployment
- [x] Proper permissions set (contents: read, pages: write, id-token: write)

### 6. Content & Images
- [x] 6 art pieces with 10 images total
- [x] 8 projects with 24+ images total
- [x] All markdown files have proper frontmatter
- [x] All images display correctly
- [x] Custom `ArtLayout.astro` for art pieces (two-column responsive)
- [x] Custom `ProjectLayout.astro` for projects (vertical hero-image)

### 7. Mobile-First CSS
- [x] Global CSS implemented in `src/styles/global.css`
- [x] Only min-width media queries used
- [x] Only em/rem values in media queries (no px)
- [x] Responsive breakpoints: 48em (tablet), 64em (desktop)

### 8. Git Workflow
- [x] Working on `milestone/3-deployment` branch
- [x] Multiple meaningful commits made
- [x] Ready to push to GitHub

## 🔄 Remaining Steps

### 9. Push to GitHub
- [ ] Push milestone/3-deployment branch: `git push origin milestone/3-deployment`

### 10. Enable GitHub Pages
- [ ] Go to repository Settings → Pages
- [ ] Set Source to "GitHub Actions"

### 11. Verify Collaborators
- [ ] Check that `simonvanherweghe` is invited as collaborator
- [ ] Check that `vaernewijck` is invited as collaborator
- [ ] Verify invitations are accepted

### 12. Deploy
- [ ] Merge `milestone/3-deployment` into `main`, OR
- [ ] Push directly to `main` branch

### 13. Monitor Deployment
- [ ] Check "Actions" tab in GitHub repository
- [ ] Verify workflow runs successfully
- [ ] Check for any build errors

### 14. Verify Live Site
- [ ] Visit https://liviubalan114.github.io/portofolio/
- [ ] Test all navigation links
- [ ] Verify images load correctly
- [ ] Test responsive design on mobile
- [ ] Verify all 18 pages are accessible

## 📊 Build Statistics
- **Total Pages**: 18
- **Art Pages**: 6 + 1 index
- **Project Pages**: 8 + 1 index
- **Other Pages**: 2 (home, about)
- **Optimized Images**: 30 WebP files
- **Build Time**: ~1.8 seconds
- **Image Optimization**: ~67% average size reduction

## 🎯 Milestone 3 Requirements Met
- [x] Site configured for GitHub Pages deployment
- [x] Base path correctly set for nested URL
- [x] GitHub Actions workflow created
- [x] All links use BASE_URL
- [x] Build process successful
- [x] Ready for automatic deployment

## 📝 Notes
- Repository: https://github.com/liviubalan114/portofolio
- Branch: milestone/3-deployment
- Deployment URL: https://liviubalan114.github.io/portofolio/
- Last build: Successful (18 pages, 30 images)
