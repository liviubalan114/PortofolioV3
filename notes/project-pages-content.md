# Project Pages — What to Show

Plan for each project page: what goes on it, which links to add, and what I still need to gather.
Order = order on the homepage.

---

## How to fill in a project page

### Where things go

| Project | Page text + links | Images (jpg/png/webp) | Videos (mp4) |
|---|---|---|---|
| A Little Magic | `src/content/projects/a-little-magic-lights-up-the-sky.md` | `src/assets/projects/a-little-magic-lights-up-the-sky/` | `public/projects/a-little-magic-lights-up-the-sky/` |
| You Are a Beast | `src/content/projects/you-are-a-beast.md` | `src/assets/projects/you-are-a-beast/` | `public/projects/you-are-a-beast/` |
| MemoMe | `src/content/projects/memome.md` | `src/assets/projects/memome/` | `public/projects/memome/` |
| Bugstick | `src/content/projects/bugstick-ad.md` | `src/assets/projects/bugstick-ad/` | `public/projects/bugstick-ad/` |
| Growing Up With Screens | `src/content/projects/growing-up-with-screens.md` | `src/assets/projects/growing-up-with-screens/` | `public/projects/growing-up-with-screens/` |

- **Images** go in `src/assets/...` — they get shrunk and converted automatically, so drop full-size exports.
- **Videos** go in `public/...` — keep them short and small (under ~10 MB). Long videos (full ads, case movies) → YouTube (unlisted) or Vimeo, then put the link in `links: video:`.
- **Big source files** (Blender, After Effects, raw renders) stay in `Portfolio source files/`, never in the project.
- Use simple file names without spaces: `process-sketch-1.jpg`, not `Screenshot 2026-10-23 at 21.03.png`.

### Links (Figma, FigJam, Behance, live site…)

Links live at the top of each project's `.md` file, between the `---` lines:
```yaml
links:
  live: "https://..."      # → "Live website" button
  figma: "https://..."     # → "Figma"
  figjam: "https://..."    # → "FigJam"
  behance: "https://..."   # → "Behance"
  video: "https://..."     # → "Watch the video"
  github: "https://..."    # → "GitHub"
  other: "https://..."     # → "More"
```
Delete the lines you don't need — a link only shows up if it's there. Replace every `"#"` before going live.
Set Figma / FigJam to **"Anyone with the link can view"** and test each link in a private window.

### The facts at the top
```yaml
year: "2026"
role: "Animation & illustration"
team: "Solo"
duration: "4 weeks"
tools: ["After Effects", "Illustrator"]
```

### Images and videos inside the text

Every `## Heading` becomes a section and an entry in the left depth meter.

- **One image** (path starts from the .md file):
  `![What the image shows](../../assets/projects/memome/process-sketch.jpg)`
- **Caption under it:** `<p class="caption">Text</p>`
- **A row of 2–4 images** — keep the empty lines exactly like this:
  ```
  <div class="media-grid">

  ![Version 1](../../assets/projects/memome/version-1.png)

  ![Version 2](../../assets/projects/memome/version-2.png)

  </div>
  ```
- **A short video:**
  `<video src="/PortofolioV3/projects/memome/clip.mp4" autoplay muted loop playsinline></video>`
- **Teacher quote:** a line starting with `> "Quote" — Teacher`
- **Placeholder box** (until you have the image): `<div class="media-placeholder">What goes here</div>`

### Gallery (end of the page, click to enlarge)
Full-quality stills — renders, screens, sketches. Add as many as you like:
```yaml
gallery:
  - src: "../../assets/projects/memome/sticker-sheet.png"
    alt: "What the image shows"
    caption: "Short label under the thumbnail"
```
A "Gallery" entry appears in the side nav automatically.

### Cover (top image + homepage card)
```yaml
cover: "../../assets/projects/memome/cover.png"
coverAlt: "What the cover shows"
coverVideo: "projects/memome/preview.mp4"   # optional short loop
coverPoster: "projects/memome/preview.jpg"  # still frame of that loop
```

**Before going live — replace or delete all placeholders:**
- [ ] `year: "20XX"` and every "Lorem ipsum"
- [ ] Every link that is `"#"` (they lead nowhere)
- [ ] Check the guessed tools: You Are a Beast (Figma, HTML/CSS, JavaScript), MemoMe (Figma, After Effects), research (FigJam, Figma)

---

## Rules for every project page

- **Show it on the page, link for extra.** Most recruiters never click external links (Behance, Figma, FigJam). The key images, videos and findings must be ON the page. Links are a bonus for the curious ones.
- **Same structure everywhere**, so pages feel like one portfolio:
  1. **Hero** — the cover video or best image, big
  2. **Facts row** — Role · Team · Duration · Tools · Year
  3. **The brief** — 2–3 sentences: what was asked
  4. **Process** — sketches, early versions, what I changed and why (the most important part)
  5. **Result** — the final thing, as big as possible
  6. **Links** — live site / Behance / Figma / video
  7. **What I learned** — 1–2 honest sentences
- **Group projects:** always say what *I* did ("My part: motion, visual design, UX").
- **Concept projects for real brands** (Disney): add "Concept project, Devine 2026".
- **Short text.** Captions under images > long paragraphs.
- **Links must work without login** — set Figma / FigJam / Behance to "anyone with the link can view" and test them in a private window.
- **Big videos** (full animations): upload to YouTube (unlisted) or Vimeo and embed. Don't put 30 MB files in the repo.

---

## 1. A Little Magic Lights Up the Sky — Blender / 3D web

**Main message:** I can build a full 3D scene in Blender and make it work as a website hero.

**Show:**
- [ ] Hero: desktop animation WITH UI (already the card preview)
- [ ] Final render, no UI — the 3D scene on its own, full width
- [ ] Mobile versions (UI + no UI) side by side → shows it was designed for phones too
- [ ] Process: the scene in Blender (viewport / wireframe / clay render vs final render) — 2–3 screenshots
- [ ] Process: early version or blockout → final (before/after)
- [ ] Optional: close-ups of details (glass slipper, carousel, castle)

**Links:** probably none needed. If the full video is longer than 10 s → YouTube/Vimeo embed.

**Facts row:** Role: 3D + web design (solo?) · Tools: Blender, Figma? · Year: 2026 · "Concept project"

**Questions for me to answer:**
- What was the brief?
- Solo or group?
- How long did it take?
- Which part am I most proud of? (teacher was impressed — by what exactly?)

**Already have:** DesktopUI.jpg, MobileUI.jpg, 4 animations (desktop/mobile, UI/no UI) — in `Portfolio source files/A little magic videos and Jpegs/`

---

## 2. You Are a Beast — solo: UX → visual → code

**Main message:** I can carry a whole project alone, from research to a working website.

**Show:**
- [ ] Hero: screen recording of the finished site (5–10 s loop as card preview)
- [ ] The brief / data: what data goes in, how it becomes an "archetype"
- [ ] Process UX: sketches, user flow, wireframes
- [ ] Process visual: moodboard, style tiles, the beast/archetype designs, typography + colours
- [ ] Result: key screens (desktop + mobile), the result screen / beast reveal
- [ ] One short code highlight only if something was tricky (e.g. "the quiz logic", "the animation") — 1 sentence + small GIF, not code dumps

**Links:**
- [ ] Live site (most important — if it's online)
- [ ] GitHub repo (optional — fine to include, shows I can build)
- [ ] Figma file (optional)

**Facts row:** Role: everything (UX, visual, code) · Team: solo · Tools: Figma, HTML/CSS/JS, … · Year

**Questions for me to answer:**
- What exactly does the site do? (one sentence a stranger understands)
- Is it online? Where?
- What was the hardest part?

---

## 3. MemoMe — group: motion, visual, UX

**Main message:** I work well in a team, and motion + visual were my part.

**Show:**
- [ ] Hero: app screens or a motion piece I made
- [ ] "My part" box right at the top: motion, visual design, UX — and team names/size
- [ ] The concept in 1–2 sentences (what MemoMe is, for who)
- [ ] Process: research → concept → wireframes (team work, keep short)
- [ ] MY work bigger: the animations / transitions / motion I made (GIFs or short loops), visual design screens I made
- [ ] Result: final app screens (mobile), prototype recording

**Links:**
- [ ] Figma prototype (clickable, if public)
- [ ] Live version (if any)
- [ ] Teammates' portfolios (nice touch, optional)

**Facts row:** Role: motion, visual design, UX · Team: X people · Tools · Year

**What I actually did (facts, Oct 2026):**
- Group project with UX, visual design and coding roles. I did NO coding.
- **Stickers:** designed ~10 of the 12 stickers myself, from start to finish.
- **Style board:** made together with the team (say "we").
- **The page design:** each of the 3 designers had 1 day to design a page. I made 4 versions and ranked them myself. The team chose mine because they liked it (not as a fallback), and **every page of the app was based on my design.** Only small changes after: bigger buttons and title (mine were smaller and more playful).
- **Motion video for the app** (`INT4_team3_caseMovie.mp4`, 1:58): **0:00–0:48 is mine** (green scenes: challenge, persona, kinetic text, chat bubbles, Antwerp map). From 0:48 (Memo me logo) it's my teammate's — our styles are clearly different. Homepage card preview = 0:34–0:42 (chat bubbles).

**How to show it:**
- [ ] Role box at the top: "My part: visual design lead for the app layout, sticker design, motion (co-animated the app video). No coding."
- [ ] Sticker showcase: grid of my 10 stickers (+ sketches → final if I have them). Caption: "10 of the 12 stickers designed by me."
- [ ] "The page that became the app": my 4 versions side by side → the chosen one highlighted → the final app screens. Caption: "The team picked this version as the base for every page; we later made the buttons and title bigger for readability." (Honest + shows teamwork.)
- [ ] Style board with "we" — short.
- [ ] Motion video: embed it, caption "Animated together with [teammate]: I did [which part]." Optionally a short clip of only my shots.
- [ ] Credit teammates by name (+ links to their portfolios).

**Still to find out:**
- Team size + names (OK to mention them?)
- Do I still have the 4 versions + sticker files / sketches?

---

## 4. Bugstick: Kickstarter Ad — After Effects

**Main message:** I can tell a story with motion: from concept to a finished ad.

**Show:**
- [ ] Hero: the FULL ad as an embedded video (YouTube unlisted / Vimeo) — ~56 s
- [ ] The brief: "pick a Kickstarter product, make an ad with a storyline" + link to the real Bugstick Kickstarter page
- [ ] Process: storyboard (photo/scan of sketches is perfect)
- [ ] Process: style frames / character design (spider, hand, room)
- [ ] Process: After Effects breakdown — timeline screenshot, rig, before/after of one shot
- [ ] 2–3 favourite stills (e.g. the top hat moment)
- [ ] Say whether I illustrated it too ("Illustrated and animated by me")

**Links:**
- [ ] YouTube / Vimeo (the full ad)
- [ ] Original Kickstarter product page

**Facts row:** Role: illustration?, animation, storytelling · Team: solo? · Tools: After Effects, Illustrator? · Duration · Year

**Already have:** full video (`Portfolio source files/`), card preview (seconds 44–50)

**Questions for me to answer:**
- Did I draw everything or were assets provided?
- Solo?
- Do I still have the storyboard / sketches?

---

## 5. Growing Up With Screens — UX research

**Main message:** I can research a real problem properly and turn findings into insights.

Research projects have no "product" to show, so the RESULT is the insights. Make them visual.

**Show:**
- [ ] Hero: a strong visual — a key finding as a big statement or stat ("X% of parents …"), or the research board
- [ ] Research question: 1 sentence (what did we want to find out, about who?)
- [ ] Method: questionnaire (how many respondents?), interviews?, desk research — as small icons/numbers, not paragraphs
- [ ] Process: affinity map / FigJam board → **screenshot, cropped to a readable part** (raw boards look messy)
- [ ] Results: 3–5 key insights, each with one number or quote
- [ ] Charts from the questionnaire (redrawn nicely, not Google Forms screenshots)
- [ ] Personas / journey map (if made)
- [ ] What came out of it: design recommendations, a concept, or the page we designed in Figma → show those screens

**Links (priority order):**
1. [ ] Behance — the full case study (best for research, it's already a nice write-up)
2. [ ] Figma — the page we designed (if it's tidy)
3. [ ] FigJam — only if the board is clean; otherwise screenshots on the page are better
- ✗ Don't link the raw questionnaire or raw data — summarise it instead

**Facts row:** Role: research, analysis, … · Team: X · Methods: questionnaire, … · Tools: FigJam, Figma · Year

**Questions for me to answer:**
- Group or solo? My part?
- How many people answered the questionnaire?
- The 3 most surprising findings?
- Did it end in a design (the Figma page) or only research?

---

## Gather list (all projects)

- [ ] Cover image or 5–10 s clip for: You Are a Beast, MemoMe, Growing Up With Screens
- [ ] Upload full Bugstick ad to YouTube (unlisted) or Vimeo
- [ ] Make Figma / FigJam / Behance links public + test them in a private window
- [ ] Find old sketches / storyboards / early versions for every project (process = most important)
- [ ] Answer the questions above, roughly — I'll turn them into text with Claude
