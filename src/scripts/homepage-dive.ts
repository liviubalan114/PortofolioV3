import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { createBubbles, createCurrentCanvas } from "./underwater";

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
).matches;

// Entrance reveals use toggleActions "play none none none" (play once,
// never reverse) instead of `once: true`. A `once` trigger kills itself the
// moment it's created past its start -- e.g. after refreshing halfway down
// the page -- and doing that while ScrollTrigger is still setting up the
// others crashes it, which stopped the rest of this script from running.

// Runs once the preloader has revealed the page (see preloader.ts).
function onSiteRevealed(callback: () => void) {
    if (document.documentElement.dataset.revealed) callback();
    else window.addEventListener("site:revealed", callback, { once: true });
}

// --- Phones: fit the hook line between the tagline and my hat -------------
// On a phone the name, the tagline and the ship all move with the screen
// height, so a hook line at a fixed spot either cut through "deep dive." or
// left a big empty loop. Instead it's measured: the top of the line hangs
// just under the tagline and its tail ends behind my hat. It's mirrored, so
// the loop swings out to the right and leaves the "UX & visual designer"
// note on the left alone.
const HOOK_VIEWBOX = { x: 20, y: 45, w: 520 }; // matches .hero-hook-svg
const COLLAGE_VIEWBOX_W = 1000; // matches .hero-collage-svg
const HAT = { x: 500, y: 70 }; // the top of my hat, in collage units

function layoutHeroHook() {
    const section = document.getElementById("home");
    const hook = section?.querySelector<HTMLElement>(".hero-hook");
    const path = hook?.querySelector<SVGPathElement>(".hero-hook-path");
    const tagline = section?.querySelector<HTMLElement>(".hero-tagline");
    const collage = section?.querySelector<HTMLElement>(".hero-collage");
    if (!section || !hook || !path || !tagline || !collage) return;

    if (!window.matchMedia("(max-width: 47.99em)").matches) {
        hook.removeAttribute("style");
        return;
    }

    const sectionRect = section.getBoundingClientRect();
    const collageRect = collage.getBoundingClientRect();
    const collageScale = collageRect.width / COLLAGE_VIEWBOX_W;
    const hat = {
        x: collageRect.left - sectionRect.left + HAT.x * collageScale,
        y: collageRect.top - sectionRect.top + HAT.y * collageScale,
    };

    // offsetTop, not the rect: the tagline is still mid-entrance when this
    // first runs. "dive." hangs about 0.9em below the line.
    const fontSize = parseFloat(getComputedStyle(tagline).fontSize);
    const tagBottom =
        offsetWithin(tagline, section).y + tagline.offsetHeight + fontSize * 0.9;

    const box = path.getBBox();
    const tail = path.getPointAtLength(0);
    const tailFromTop = tail.y - box.y;
    // Mirrored: what's left of the tail in the drawing ends up on the right.
    const tailToRight = tail.x - box.x;
    const tailFromLeft = box.x + box.width - tail.x;

    const gutter = 12;
    // As big as the gap allows, but the loop must stay on screen...
    const maxScale = Math.min(
        (hat.x - gutter) / tailFromLeft,
        (sectionRect.width - gutter - hat.x) / tailToRight,
        256 / HOOK_VIEWBOX.w,
    );
    // ...and never so small it turns into a scribble. On short screens the
    // tail then just runs further down, behind me.
    const minScale = Math.min(maxScale, 130 / tailFromTop);
    const fitScale = (hat.y - (tagBottom + gutter)) / tailFromTop;
    const scale = Math.max(minScale, Math.min(maxScale, fitScale));

    // Tail at the hat, unless the gap was too small to fit: then the top
    // stays under the tagline and the tail tucks in behind me.
    const top = Math.max(hat.y - tailFromTop * scale, tagBottom + gutter);
    const svgTop = top - (box.y - HOOK_VIEWBOX.y) * scale;
    const width = HOOK_VIEWBOX.w * scale;
    const svgLeft = hat.x - width + (tail.x - HOOK_VIEWBOX.x) * scale;

    hook.style.top = `${svgTop}px`;
    hook.style.left = `${svgLeft}px`;
    hook.style.width = `${width}px`;
    hook.style.transform = "scaleX(-1)";
}

layoutHeroHook();
document.fonts?.ready.then(layoutHeroHook);
window.addEventListener("load", layoutHeroHook);
let hookResize = 0;
window.addEventListener("resize", () => {
    cancelAnimationFrame(hookResize);
    hookResize = requestAnimationFrame(layoutHeroHook);
});

// --- Hero entrance: text rises in and the hook line draws itself ----------
// Built paused (so the hidden start state applies straight away, under the
// preloader) and played the moment the page is revealed.
if (!prefersReducedMotion) {
    const heroTl = gsap.timeline({ paused: true });
    heroTl
        .from(".hero-name-line", {
            opacity: 0,
            x: -36,
            duration: 0.85,
            ease: "power3.out",
            stagger: 0.14,
        }, 0.1)
        .from(".hero-tagline", {
            opacity: 0,
            y: 16,
            duration: 0.7,
            ease: "power3.out",
        }, 0.4)
        // The ship (with me on it) rises out of the water...
        .from(".hero-collage-svg", {
            yPercent: 14,
            opacity: 0,
            duration: 1.3,
            ease: "power3.out",
        }, 0.15)
        // The circles behind me pop in...
        .from(".hero-blob", {
            scale: 0,
            transformOrigin: "50% 50%",
            duration: 0.9,
            ease: "back.out(1.6)",
            stagger: 0.12,
        }, 0.45)
        // The blue note scribbles itself in, and the pink star.
        .fromTo(
            ".hero-note-arrow path",
            { drawSVG: "0%" },
            { drawSVG: "100%", duration: 0.45, ease: "power2.inOut", stagger: 0.2 },
            1.1,
        )
        .from(".hero-note-text", {
            opacity: 0,
            y: 8,
            rotation: -4,
            duration: 0.5,
            ease: "back.out(2)",
        }, 1.2)
        .fromTo(
            ".hero-star path",
            { drawSVG: "0%" },
            { drawSVG: "100%", duration: 0.6, ease: "power2.out" },
            1.35,
        )
        .fromTo(
            ".hero-hook-path",
            { drawSVG: "0%" },
            { drawSVG: "100%", duration: 1.8, ease: "power2.inOut" },
            0.2,
        );
    onSiteRevealed(() => heroTl.play());

    gsap.to(".dive-cue i", {
        y: 8,
        repeat: -1,
        yoyo: true,
        duration: 1.1,
        ease: "sine.inOut",
    });
}

// --- Trails: one long line through a set of anchor points, drawn on scroll -
// Anchors are measured with offsetLeft/offsetTop (not getBoundingClientRect)
// so in-flight reveal transforms on the cards never bend the line.
type Point = { x: number; y: number };

function offsetWithin(el: HTMLElement, ancestor: HTMLElement): Point {
    let x = 0;
    let y = 0;
    let node: HTMLElement | null = el;
    while (node && node !== ancestor) {
        x += node.offsetLeft;
        y += node.offsetTop;
        node = node.offsetParent as HTMLElement | null;
    }
    return { x, y };
}

// Each segment's control points overshoot sideways past its endpoints, so
// the line swings in loose S-curves instead of going point to point.
function trailPath(points: Point[], overshoot = 0.35) {
    let d = `M${points[0].x},${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
        const a = points[i - 1];
        const b = points[i];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        d += ` C${a.x - dx * overshoot},${a.y + dy * 0.55} ${b.x + dx * overshoot},${b.y - dy * 0.55} ${b.x},${b.y}`;
    }
    return d;
}

function setupTrail(
    container: HTMLElement,
    svg: SVGSVGElement,
    path: SVGPathElement,
    getPoints: () => Point[],
    start: string,
    end: string,
) {
    let tween: gsap.core.Tween | null = null;

    const build = () => {
        svg.setAttribute(
            "viewBox",
            `0 0 ${container.offsetWidth} ${container.offsetHeight}`,
        );
        path.setAttribute("d", trailPath(getPoints()));
        if (prefersReducedMotion) return;
        tween?.scrollTrigger?.kill();
        tween?.kill();
        tween = gsap.fromTo(
            path,
            { drawSVG: "0%" },
            {
                drawSVG: "100%",
                ease: "none",
                scrollTrigger: { trigger: container, start, end, scrub: 0.6 },
            },
        );
    };

    build();
    window.addEventListener("load", build);
    let resizeTimer = 0;
    window.addEventListener("resize", () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(build, 200);
    });
}

// --- Anchor drop with the hello (scroll-scrubbed) --------------------------
// The anchor hangs on a chain from the waterline. Once it reaches ~35% down
// the screen it holds there while you scroll (sinking through the water at
// your pace, swaying a little), then lands with a small thud as the chain
// goes slack -- and that's the moment "Hi, I'm Liviu." pops in beside it.
function setupAnchorDrop(section: HTMLElement) {
    const intro = section.querySelector<HTMLElement>(".about-intro");
    const unit = intro?.querySelector<HTMLElement>(".about-drop");
    const anchor = unit?.querySelector<HTMLElement>(".about-anchor");
    const chainSvg = intro?.querySelector<SVGSVGElement>(".about-chain");
    const chainPath = intro?.querySelector<SVGPathElement>(".about-chain-path");
    if (!intro || !unit || !anchor || !chainSvg || !chainPath) return;

    const chain = { slack: 0 };
    const HOLD_AT = 0.35; // fraction of the viewport the unit sinks at

    // Resting geometry in the intro's coordinates, measured with offsets so
    // the unit's own transforms never skew it.
    const measure = () => {
        const a = offsetWithin(anchor, intro);
        const introTop = offsetWithin(intro, section).y;
        chainSvg.setAttribute(
            "viewBox",
            `0 0 ${intro.offsetWidth} ${intro.offsetHeight}`,
        );
        const ax = a.x + anchor.offsetWidth / 2;
        gsap.set(unit, { transformOrigin: `${ax - unit.offsetLeft}px 0px` });
        return {
            ax,
            ay: a.y + anchor.offsetWidth * 0.05,
            surface: -introTop,
            sink: Math.max(0, introTop - 80),
        };
    };
    let geo = measure();

    const drawChain = () => {
        const bottom = geo.ay + Number(gsap.getProperty(unit, "y"));
        const midY = (geo.surface + bottom) / 2;
        chainPath.setAttribute(
            "d",
            `M${geo.ax},${geo.surface} Q${geo.ax + chain.slack},${midY} ${geo.ax},${bottom}`,
        );
    };

    if (prefersReducedMotion) {
        drawChain();
        window.addEventListener("resize", () => {
            geo = measure();
            drawChain();
        });
        return;
    }

    const anchorIcon = anchor.querySelector("svg");
    const land = () => {
        if (anchorIcon)
            gsap.fromTo(
                anchorIcon,
                { y: 0 },
                { y: 7, duration: 0.14, ease: "power2.out", yoyo: true, repeat: 1 },
            );
        gsap.to(chain, {
            slack: 22,
            duration: 1.4,
            ease: "elastic.out(1, 0.4)",
            onUpdate: drawChain,
        });
    };
    const lift = () => {
        gsap.to(chain, { slack: 0, duration: 0.4, onUpdate: drawChain });
    };

    // Scroll distance equals the sink distance and the tween is linear, so
    // while it runs the unit stays put on screen as the water scrolls by.
    gsap.timeline({
        onUpdate: drawChain,
        scrollTrigger: {
            trigger: intro,
            start: () => `top-=${geo.sink} ${HOLD_AT * 100}%`,
            end: `top ${HOLD_AT * 100}%`,
            scrub: true,
            invalidateOnRefresh: true,
            onRefreshInit: () => {
                geo = measure();
            },
            onRefresh: drawChain,
            onLeave: land,
            onEnterBack: lift,
        },
    })
        .fromTo(unit, { y: () => -geo.sink }, { y: 0, ease: "none", duration: 1 }, 0)
        .to(unit, {
            keyframes: { rotation: [0, 1.5, -1.5, 1, -0.5, 0], easeEach: "sine.inOut" },
            ease: "none",
            duration: 1,
        }, 0);

    drawChain();
}

// --- About: hello line and the story stops on a string --------------------
const aboutSection = document.querySelector<HTMLElement>(
    ".dive-section--about",
);

if (aboutSection) {
    const journey = aboutSection.querySelector<HTMLElement>(".about-journey");
    const trailSvg = aboutSection.querySelector<SVGSVGElement>(".about-trail");
    const trailPathEl =
        aboutSection.querySelector<SVGPathElement>(".about-trail-path");
    const stops = Array.from(
        aboutSection.querySelectorAll<HTMLElement>(".about-stop"),
    );
    // The string runs from the hello down through each stop's corner
    // picture, then (on wider screens) trails off below the last card. On
    // phones the last photo and its note sit under the card, so it stops
    // at the laptop there.
    if (journey && trailSvg && trailPathEl) {
        setupTrail(
            journey,
            trailSvg,
            trailPathEl,
            () => {
                const w = journey.offsetWidth;
                const h = journey.offsetHeight;
                const anchors = stops.map((stop) => {
                    const doodle =
                        stop.querySelector<HTMLElement>(".about-doodle-wrap") ??
                        stop;
                    const o = offsetWithin(doodle, journey);
                    return {
                        x: o.x + doodle.offsetWidth / 2,
                        y: o.y + doodle.offsetHeight / 2,
                    };
                });
                const tail = window.matchMedia("(min-width: 48em)").matches
                    ? [{ x: w * 0.42, y: h + 70 }]
                    : [];
                return [{ x: w * 0.08, y: -90 }, ...anchors, ...tail];
            },
            "top 75%",
            "bottom 55%",
        );
    }

    setupAnchorDrop(aboutSection);

    if (!prefersReducedMotion) {
        const hello = aboutSection.querySelector(".about-hello");
        const helloLine = aboutSection.querySelector(
            ".about-line:first-child .about-line-inner",
        );
        const helloSub = aboutSection.querySelector(".about-line--sub");
        const face = aboutSection.querySelector(".about-face");
        const underline = aboutSection.querySelector(".about-underline path");

        const helloTl = gsap.timeline({
            // Plays when the anchor lands: same spot the drop ends
            // (the intro's top at 35% of the screen).
            scrollTrigger: {
                trigger: aboutSection.querySelector(".about-intro") ?? hello,
                start: "top 35%",
                toggleActions: "play none none none",
            },
        });
        // A small pop as it appears, then the line slides up out of its mask.
        if (hello)
            helloTl.from(hello, {
                scale: 0.9,
                opacity: 0,
                transformOrigin: "0% 60%",
                duration: 0.55,
                ease: "back.out(2.2)",
            }, 0);
        if (helloLine)
            helloTl.from(helloLine, { yPercent: 110, duration: 0.8, ease: "power4.out" }, 0);
        if (face)
            helloTl.from(face, {
                scale: 0,
                rotation: -45,
                duration: 0.8,
                ease: "back.out(2.2)",
            }, 0.35);
        if (helloSub)
            helloTl.from(helloSub, { y: 30, opacity: 0, duration: 0.7, ease: "power3.out" }, 0.4);
        // The pink note: the arrow scribbles itself, then the words pop in.
        const noteArrow = aboutSection.querySelectorAll(".about-name-arrow path");
        const noteText = aboutSection.querySelector(".about-name-text");
        if (noteArrow.length)
            helloTl.fromTo(
                noteArrow,
                { drawSVG: "0%" },
                { drawSVG: "100%", duration: 0.45, ease: "power2.inOut", stagger: 0.25 },
                0.9,
            );
        if (noteText)
            helloTl.from(noteText, {
                opacity: 0,
                y: 8,
                rotation: -4,
                duration: 0.5,
                ease: "back.out(2)",
            }, 1.3);
        if (underline)
            helloTl.fromTo(
                underline,
                { drawSVG: "0%" },
                { drawSVG: "100%", duration: 0.8, ease: "power2.inOut" },
                0.9,
            );

        stops.forEach((stop) => {
            const card = stop.querySelector(".about-stop-card");
            const doodleParts = stop.querySelectorAll(
                ".about-doodle path, .about-doodle circle",
            );
            const textBits = stop.querySelectorAll(
                ".about-stop-meta, .about-stop-title, .about-stop-body",
            );
            // (the wrapper, so GSAP doesn't fight the image's CSS rotation)
            const cornerPic = stop.querySelector(".about-corner-pic")?.parentElement;
            const chips = stop.querySelectorAll(".about-chips li");
            const photo = stop.querySelector<HTMLElement>(".about-photo");
            const markLine = stop.querySelector(".about-mark-line path");
            const tilt = stop.dataset.side === "right" ? 5 : -5;

            const tl = gsap.timeline({
                scrollTrigger: { trigger: stop, start: "top 80%", toggleActions: "play none none none" },
            });
            if (card)
                tl.from(card, {
                    y: 80,
                    rotation: tilt,
                    opacity: 0,
                    duration: 0.9,
                    ease: "back.out(1.4)",
                }, 0);
            if (doodleParts.length)
                tl.fromTo(
                    doodleParts,
                    { drawSVG: "0%" },
                    { drawSVG: "100%", duration: 0.7, ease: "power2.inOut", stagger: 0.12 },
                    0.3,
                );
            // The pencil / laptop pops into its corner.
            if (cornerPic)
                tl.from(cornerPic, {
                    scale: 0.3,
                    opacity: 0,
                    duration: 0.7,
                    ease: "back.out(2)",
                }, 0.3);
            if (textBits.length)
                tl.from(textBits, {
                    y: 18,
                    opacity: 0,
                    duration: 0.55,
                    ease: "power2.out",
                    stagger: 0.08,
                }, 0.35);
            if (chips.length)
                tl.fromTo(
                    chips,
                    { scale: 0, rotation: (i: number) => (i % 2 ? 12 : -12) },
                    {
                        scale: 1,
                        rotation: 0,
                        duration: 0.6,
                        ease: "back.out(2.5)",
                        stagger: 0.09,
                    },
                    0.75,
                );
            // The photo drops onto its pin and swings to rest.
            if (photo)
                tl.from(photo, {
                    y: -90,
                    opacity: 0,
                    rotation: Number(photo.dataset.tilt ?? 0) * 5,
                    duration: 1.3,
                    ease: "elastic.out(1, 0.5)",
                }, 0.45);
            // Depth: the photo moves a little slower than the page.
            const pic = stop.querySelector<HTMLElement>(".about-snap-pic");
            if (pic)
                gsap.fromTo(
                    pic,
                    { yPercent: 6 },
                    {
                        yPercent: -6,
                        ease: "none",
                        scrollTrigger: { trigger: stop, start: "top bottom", end: "bottom top", scrub: true },
                    },
                );
            // The pink notes are "written" when they come into view: the
            // arrow draws itself, then the words appear left to right. It
            // always plays to the end, so a note is never left half-written
            // when you stop scrolling. The list items go one after another.
            stop.querySelectorAll<HTMLElement>(".about-note, .about-list li").forEach(
                (note) => {
                    const listIndex = note.matches(".about-list li")
                        ? Array.from(note.parentElement?.children ?? []).indexOf(note)
                        : 0;
                    const write = gsap.timeline({
                        delay: listIndex * 0.35,
                        scrollTrigger: {
                            trigger: note,
                            start: "top 95%",
                            toggleActions: "play none none none",
                        },
                    });
                    const arrowPaths = note.querySelectorAll(
                        ".about-note-arrow path, .about-list-arrow path",
                    );
                    if (arrowPaths.length)
                        write.fromTo(
                            arrowPaths,
                            { drawSVG: "0%" },
                            { drawSVG: "100%", duration: 0.35, ease: "power1.inOut", stagger: 0.15 },
                        );
                    write.fromTo(
                        note.querySelector(".about-note-text") ?? note,
                        { clipPath: "inset(-0.4em 100% -0.4em -0.4em)" },
                        {
                            clipPath: "inset(-0.4em -0.4em -0.4em -0.4em)",
                            duration: 0.7,
                            ease: "power1.inOut",
                        },
                        arrowPaths.length ? "-=0.1" : 0,
                    );
                },
            );
            if (markLine)
                tl.fromTo(
                    markLine,
                    { drawSVG: "0%" },
                    { drawSVG: "100%", duration: 0.6, ease: "power2.inOut" },
                    0.95,
                );
        });
    }
}

// --- Ambient current canvas + bubbles (shared with the project pages) -----
const canvas = document.getElementById("dive-canvas") as HTMLCanvasElement | null;
if (canvas) {
    createCurrentCanvas(
        canvas,
        document.querySelector(".underwater-gradient"),
        prefersReducedMotion,
    );
}

// Bubbles only spawn past the home section; the splash fires each time you
// cross the waterline (see setActiveSection).
const bubbleLayer = document.getElementById("bubble-layer");
let triggerDiveSplash: (() => void) | null = null;

if (bubbleLayer && !prefersReducedMotion) {
    triggerDiveSplash = createBubbles(bubbleLayer, () => isUnderwater).splash;
}

// --- Section tracking: depth-meter active labels --------------------------
const sections = Array.from(
    document.querySelectorAll<HTMLElement>(".dive-section"),
);
const depthItems = Array.from(
    document.querySelectorAll<HTMLButtonElement>(".depth-item"),
);
const depthFill = document.querySelector<HTMLElement>(".depth-fill");
const depthMeter = document.querySelector<HTMLElement>(".depth-meter");

// Tracks whether the viewport is currently past the waterline (any section
// other than "home"). The mouse-bubble trail below only spawns while this
// is true.
let isUnderwater = false;

function setActiveSection(index: number) {
    depthItems.forEach((item, i) => {
        item.classList.toggle("is-active", i === index);
    });
    // The home section is a bright "above water" surface, unlike the dark
    // teal of every other section, so the meter needs dark ink instead of
    // its usual light text to stay readable there.
    depthMeter?.classList.toggle("on-surface", index === 0);
    const enteringWater = index > 0 && !isUnderwater;
    isUnderwater = index > 0;
    if (enteringWater) {
        triggerDiveSplash?.();
    }
    // The line drops to the middle of the active label, hook and all.
    const current = depthItems[index];
    if (depthFill && current) {
        const center = current.offsetTop + current.offsetHeight / 2;
        depthFill.style.height = `${center}px`;
    }
}

// Hide the meter once the footer comes up, so it never sits on top of the
// contact links.
const siteFooter = document.getElementById("site-footer");
if (siteFooter && depthMeter) {
    new IntersectionObserver(([entry]) => {
        depthMeter.classList.toggle("is-hidden", entry.isIntersecting);
    }).observe(siteFooter);
}

if (sections.length) {
    // Sections can be taller than one viewport (e.g. the projects grid), so a
    // plain area-ratio threshold never fires for them. Instead we watch for
    // a section crossing the vertical center of the viewport, which works
    // regardless of how tall any individual section is.
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const index = sections.indexOf(entry.target as HTMLElement);
                    if (index !== -1) setActiveSection(index);
                }
            });
        },
        { rootMargin: "-50% 0px -50% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
}

depthItems.forEach((item) => {
    item.addEventListener("click", () => {
        const targetId = item.dataset.target;
        const target = targetId ? document.getElementById(targetId) : null;
        target?.scrollIntoView({ behavior: "smooth" });
    });
});

// --- Waterline: looping wave under the hero -------------------------------
if (!prefersReducedMotion) {
    // Each wave path tiles every 600 of its 2400-wide viewBox (4 repeats), so
    // sliding it by exactly one quarter of its width loops seamlessly.
    gsap.to(".wave-shape--back", {
        xPercent: -25,
        repeat: -1,
        duration: 16,
        ease: "none",
    });
    gsap.to(".wave-shape--front", {
        xPercent: -25,
        repeat: -1,
        duration: 9,
        ease: "none",
    });
}

// --- Projects: fishing line trail + hook-and-reel card reveals -------------
const projectsGrid = document.querySelector<HTMLElement>(".projects-grid");
const projectWraps = Array.from(
    document.querySelectorAll<HTMLElement>(".project-card-wrap"),
);

if (projectsGrid) {
    const svg = projectsGrid.querySelector<SVGSVGElement>(".projects-trail");
    const path = projectsGrid.querySelector<SVGPathElement>(
        ".projects-trail-path",
    );
    if (svg && path && projectWraps.length) {
        setupTrail(
            projectsGrid,
            svg,
            path,
            () => {
                const w = projectsGrid.offsetWidth;
                const h = projectsGrid.offsetHeight;
                const anchors = projectWraps.map((wrap) => {
                    const visual =
                        wrap.querySelector<HTMLElement>(".project-visual") ?? wrap;
                    const o = offsetWithin(visual, projectsGrid);
                    return {
                        x: o.x + visual.offsetWidth / 2,
                        y: o.y + visual.offsetHeight / 2,
                    };
                });
                return [{ x: w * 0.5, y: -160 }, ...anchors, { x: w * 0.5, y: h + 120 }];
            },
            "top 70%",
            "bottom 60%",
        );
    }
}

// Heading: lines rise, then "surfacing" pops up letter by letter, the wave
// line draws under it, and the letters keep bobbing as bubbles rise off it.
const projectsHead = document.querySelector<HTMLElement>(".projects-head");

if (projectsHead) {
    const waveLine = projectsHead.querySelector(".projects-wave path");
    const letters = projectsHead.querySelectorAll(".surf-letter");

    if (prefersReducedMotion) {
        projectsHead.classList.add("is-surfaced");
    } else {
        const tl = gsap.timeline({
            scrollTrigger: { trigger: projectsHead, start: "top 78%", toggleActions: "play none none none" },
            onComplete: () => {
                gsap.to(letters, {
                    y: -6,
                    duration: 1.3,
                    ease: "sine.inOut",
                    stagger: { each: 0.12, repeat: -1, yoyo: true },
                });
            },
        });
        tl.from(projectsHead.querySelectorAll(".projects-title-line:first-child, .projects-worth"), {
                y: 60,
                opacity: 0,
                duration: 0.8,
                ease: "power4.out",
                stagger: 0.15,
            }, 0.1)
            .from(letters, {
                yPercent: 130,
                opacity: 0,
                rotation: () => gsap.utils.random(-25, 25),
                duration: 0.9,
                ease: "back.out(2.5)",
                stagger: 0.06,
            }, 0.45);
        if (waveLine)
            tl.fromTo(
                waveLine,
                { drawSVG: "0%" },
                { drawSVG: "100%", duration: 1, ease: "power2.inOut" },
                0.8,
            );
        tl.call(() => projectsHead.classList.add("is-surfaced"), [], 1.2);
    }
}

// Each card: fishing lines streak across, the hook drops and bites, reels
// the image up with a bounce and lets go; the stack fans out and the
// string-art shape draws itself. Kept short (~1.7s) and the text comes in
// while the image is still being reeled up, so nobody has to wait to read.
projectWraps.forEach((wrap) => {
    const card = wrap.querySelector<HTMLElement>(".project-card");
    const rig = wrap.querySelector<HTMLElement>(".hook-rig");
    const frame = wrap.querySelector<HTMLElement>(".project-frame");
    if (!card || !rig || !frame || prefersReducedMotion) return;

    const lines = wrap.querySelectorAll(".project-line");
    const stackBack = wrap.querySelector(".project-stack--back");
    const stackOutline = wrap.querySelector(".project-stack--outline");
    const decoPath = wrap.querySelector(".project-deco path");
    const tags = wrap.querySelectorAll(".project-tag");
    const bignum = wrap.querySelector(".project-bignum");
    const index = wrap.querySelector(".project-index");
    const words = wrap.querySelectorAll(".project-title .word");
    const description = wrap.querySelector(".project-description");
    const cta = wrap.querySelector(".project-cta");
    const isRight = wrap.dataset.side === "right";

    const CATCH_DEPTH = 170; // px below its resting spot where the hook bites
    const above = -window.innerHeight;

    if (bignum)
        gsap.fromTo(
            bignum,
            { y: 90 },
            {
                y: -90,
                ease: "none",
                scrollTrigger: {
                    trigger: wrap,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true,
                },
            },
        );

    gsap.set(frame, {
        y: CATCH_DEPTH,
        opacity: 0,
        rotation: isRight ? 6 : -6,
        transformPerspective: 900,
    });
    gsap.set(rig, { y: above });
    if (lines.length) gsap.set(lines, { drawSVG: "0% 0%", visibility: "visible" });
    if (decoPath) gsap.set(decoPath, { drawSVG: "0%" });

    const tl = gsap.timeline({
        scrollTrigger: { trigger: wrap, start: "top 80%", toggleActions: "play none none none" },
    });

    lines.forEach((line, i) => {
        const at = i * 0.08;
        tl.to(line, { drawSVG: "0% 100%", duration: 0.4, ease: "power2.inOut" }, at)
            .to(line, { drawSVG: "100% 100%", duration: 0.4, ease: "power2.in" }, at + 0.3);
    });

    // Parked a screen above its card, a waiting hook would hang over the
    // previous card, so it only becomes visible for its own drop.
    tl.set(rig, { visibility: "visible" }, 0.05)
        .to(rig, { y: CATCH_DEPTH, duration: 0.4, ease: "power3.in" }, 0.05)
        .to(frame, { opacity: 1, duration: 0.12 }, 0.4)
        .to([rig, frame], {
            y: CATCH_DEPTH + 18,
            duration: 0.08,
            ease: "power2.out",
            yoyo: true,
            repeat: 1,
        }, 0.45)
        .to([rig, frame], { y: 0, duration: 0.6, ease: "back.out(1.5)" }, 0.6)
        .to(frame, { rotation: 0, duration: 0.8, ease: "elastic.out(1, 0.45)" }, 0.6)
        .to(rig, { y: above, duration: 0.4, ease: "power3.in" }, 1.1)
        .set(rig, { visibility: "hidden" });

    if (stackBack)
        tl.from(stackBack, { x: 0, y: 0, rotation: 0, duration: 0.5, ease: "back.out(2)" }, 1);
    if (stackOutline)
        tl.from(stackOutline, { x: 0, y: 0, rotation: 0, duration: 0.5, ease: "back.out(2)" }, 1.05);
    if (decoPath)
        tl.to(decoPath, { drawSVG: "100%", duration: 0.8, ease: "power2.inOut" }, 1);

    if (bignum)
        tl.from(bignum, { opacity: 0, x: isRight ? -120 : 120, duration: 0.8, ease: "power3.out" }, 0.6);
    if (index)
        tl.from(index, { scale: 0, opacity: 0, duration: 0.4, ease: "back.out(2.5)" }, 0.5);
    if (words.length)
        tl.from(words, { yPercent: 115, duration: 0.6, ease: "power4.out", stagger: 0.05 }, 0.55);
    if (tags.length)
        tl.from(tags, {
            y: -40,
            opacity: 0,
            rotation: (i: number) => (i % 2 ? 20 : -20),
            duration: 0.9,
            ease: "elastic.out(1, 0.4)",
            stagger: 0.08,
        }, 0.9);
    if (description)
        tl.from(description, { y: 20, opacity: 0, duration: 0.5, ease: "power2.out" }, 0.7);
    if (cta)
        tl.from(cta, { x: -16, opacity: 0, duration: 0.4, ease: "power2.out" }, 0.85);

    // Hover: the frame tilts toward the pointer in 3D.
    const tiltX = gsap.quickTo(frame, "rotationX", { duration: 0.5, ease: "power3" });
    const tiltY = gsap.quickTo(frame, "rotationY", { duration: 0.5, ease: "power3" });
    card.addEventListener("pointermove", (event) => {
        const r = frame.getBoundingClientRect();
        tiltY(((event.clientX - r.left) / r.width - 0.5) * 12);
        tiltX(-((event.clientY - r.top) / r.height - 0.5) * 12);
    }, { passive: true });
    card.addEventListener("pointerleave", () => {
        tiltX(0);
        tiltY(0);
    });
});

// --- Swimming fish: ambient wildlife between About and Projects -----------
// Drawn facing left by default (head/nose at the low-x end of the artwork),
// so scaleX is inverted relative to travel direction: scaleX -1 = facing
// right, scaleX 1 = facing left. It wanders back and forth across its zone
// at varying speed/distance, sometimes swimming fully off one edge before
// turning back, with a continuously flicking tail for a natural feel.
const fishZone = document.querySelector<HTMLElement>(".fish-zone");
const fish = document.querySelector<HTMLElement>(".fish");
const fishTailGroup = fish?.querySelector<SVGGElement>(".fish-tail-group");

if (fishZone && fish && fishTailGroup && !prefersReducedMotion) {
    // Continuous tail flick, independent of how fast the fish is travelling.
    // Pivots from the tail's own left edge (0%), which is where it overlaps
    // and attaches to the body -- the fin tip on the right is the free end
    // that should swing, not the other way around.
    gsap.to(fishTailGroup, {
        rotation: 22,
        transformOrigin: "0% 50%",
        duration: 0.28,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
    });

    let facing = 1; // 1 = facing/moving right, -1 = facing/moving left
    const margin = 90;

    // Keep the fish parked just off the left edge (and invisible) until the
    // zone is actually about to scroll into view -- that way it's never
    // wandered off-frame by the time the visitor gets here.
    gsap.set(fish, { x: -margin, opacity: 0 });

    function swimOnce() {
        const zoneWidth = fishZone!.offsetWidth;
        // Let the target sometimes fall outside the zone's own width so the
        // fish genuinely swims off-frame before turning back.
        const targetX = gsap.utils.random(-margin, zoneWidth + margin);
        const currentX = Number(gsap.getProperty(fish, "x")) || 0;
        const distance = Math.abs(targetX - currentX);
        const duration = gsap.utils.clamp(
            2.5,
            9,
            distance / gsap.utils.random(45, 75),
        );
        const newFacing = targetX >= currentX ? 1 : -1;

        if (newFacing !== facing) {
            facing = newFacing;
            gsap.to(fish, { scaleX: -facing, duration: 0.3, ease: "power1.inOut" });
        }

        gsap.to(fish, {
            x: targetX,
            duration,
            ease: "sine.inOut",
            onComplete: () => {
                const pause = gsap.utils.random(0.5, 2.5);
                gsap.delayedCall(pause, swimOnce);
            },
        });

        // A little vertical drift while cruising, purely cosmetic.
        gsap.to(fish, {
            y: gsap.utils.random(-16, 16),
            duration: duration / 2,
            ease: "sine.inOut",
            yoyo: true,
            repeat: 1,
        });
    }

    // The first time the fish zone is about to be seen, make sure the fish
    // is genuinely swimming onto the screen from off-frame -- guaranteeing
    // the visitor catches it -- then hand off to the regular free-roam loop.
    let fishStarted = false;
    ScrollTrigger.create({
        trigger: fishZone,
        start: "top 90%",
        onEnter: () => {
            if (fishStarted) return;
            fishStarted = true;
            const zoneWidth = fishZone!.offsetWidth;
            gsap.set(fish, { x: -margin, opacity: 1, scaleX: -1 });
            facing = 1;
            gsap.to(fish, {
                x: zoneWidth * 0.35,
                duration: 2.2,
                ease: "sine.inOut",
                onComplete: swimOnce,
            });
        },
    });
}

// --- "What I learned" skills reel: infinite marquee rows ------------------
// Each row's track holds its item list duplicated as many times as needed to
// always cover the row edge-to-edge, however wide the viewport is -- so
// translating by exactly one copy's width and looping is a perfectly
// seamless "film roll": the moment content exits one edge, an identical
// copy is already filling the other. Rows sit fully hidden until scrolled
// into view, then swoop in fast from off-screen (opposite of their steady
// drift direction) and settle into a slow, perpetual crawl.
const reelRows = Array.from(
    document.querySelectorAll<HTMLElement>(".reel-row"),
);

reelRows.forEach((row) => {
    const track = row.querySelector<HTMLElement>(".reel-track");
    const unit = track?.querySelector<HTMLElement>(".reel-group");
    if (!track || !unit) return;
    const unitWidth = unit.getBoundingClientRect().width;
    if (!unitWidth) return;
    // Guarantee at least two full copies' worth of width beyond the row's
    // own width, so there's never a gap at the end of the track.
    const targetWidth = row.clientWidth * 2 + unitWidth;
    while (track.scrollWidth < targetWidth) {
        const clone = unit.cloneNode(true) as HTMLElement;
        clone.setAttribute("aria-hidden", "true");
        track.appendChild(clone);
    }
});

if (reelRows.length && !prefersReducedMotion) {
    const speeds = [16, 20, 18]; // px/sec, one per row -- slow ambient crawl

    // Hide every row up front -- the "water" is empty until it's scrolled
    // into view.
    reelRows.forEach((row) => {
        const track = row.querySelector<HTMLElement>(".reel-track");
        if (track) gsap.set(track, { autoAlpha: 0 });
    });

    const startReel = (row: HTMLElement, index: number) => {
        const track = row.querySelector<HTMLElement>(".reel-track");
        const unit = track?.querySelector<HTMLElement>(".reel-group");
        if (!track || !unit) return;
        const unitWidth = unit.getBoundingClientRect().width;
        const speed = speeds[index % speeds.length];
        const duration = unitWidth / speed;
        const isRight = row.dataset.dir === "right";
        const restX = isRight ? -unitWidth : 0;
        const entryOffset = Math.max(row.clientWidth, unitWidth) || unitWidth;
        // Swoop in opposite of the steady drift direction: "left" rows drift
        // left forever, so they enter travelling right (and vice versa).
        const entryX = isRight ? restX + entryOffset : restX - entryOffset;

        const beginDrift = () => {
            const drift = isRight
                ? gsap.fromTo(
                      track,
                      { x: -unitWidth },
                      { x: 0, duration, ease: "none", repeat: -1 },
                  )
                : gsap.to(track, {
                      x: -unitWidth,
                      duration,
                      ease: "none",
                      repeat: -1,
                  });

            // Hovering a row eases its school to a stop so the words can
            // be read, then lets it swim on again.
            row.addEventListener("mouseenter", () => {
                gsap.to(drift, { timeScale: 0, duration: 0.6, ease: "power2.out" });
            });
            row.addEventListener("mouseleave", () => {
                gsap.to(drift, { timeScale: 1, duration: 0.8, ease: "power2.in" });
            });
        };

        // Swoop in from fully outside the row, fast, opposite of the
        // steady drift direction, then hand off into the slow loop above.
        gsap.set(track, { x: entryX, autoAlpha: 1 });
        gsap.to(track, {
            x: restX,
            duration: 1,
            ease: "power3.out",
            onComplete: beginDrift,
        });
    };

    const reelObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const row = entry.target as HTMLElement;
                const index = reelRows.indexOf(row);
                startReel(row, index === -1 ? 0 : index);
                observer.unobserve(row);
            });
        },
        { threshold: 0.2 },
    );

    reelRows.forEach((row) => reelObserver.observe(row));
}

