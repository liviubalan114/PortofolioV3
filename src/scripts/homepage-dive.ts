import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
).matches;

// Runs once the preloader has revealed the page (see preloader.ts).
function onSiteRevealed(callback: () => void) {
    if (document.documentElement.dataset.revealed) callback();
    else window.addEventListener("site:revealed", callback, { once: true });
}

// --- Hero entrance: text rises in and the hook line draws itself ----------
// Built paused (so the hidden start state applies straight away, under the
// preloader) and played the moment the page is revealed.
if (!prefersReducedMotion) {
    const heroTl = gsap.timeline({ paused: true });
    heroTl
        .from(".dive-section--home .section-kicker", {
            opacity: 0,
            y: 16,
            duration: 0.7,
            ease: "power3.out",
        }, 0)
        .from(".dive-section--home .dive-title", {
            opacity: 0,
            y: 24,
            duration: 0.8,
            ease: "power3.out",
        }, 0.1)
        .from(".dive-section--home .dive-sub", {
            opacity: 0,
            y: 20,
            duration: 0.7,
            ease: "power3.out",
        }, 0.25)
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

// --- "Who am I" anchor pull (scroll-scrubbed) ------------------------------
// The title starts bobbing just under the waterline with an anchor tied to
// it. Scrolling sinks the anchor; once the rope goes taut it drags the title
// down into place above the hello, and the anchor settles beside it.
function setupAnchorPull(section: HTMLElement) {
    const intro = section.querySelector<HTMLElement>(".about-intro");
    const kicker = intro?.querySelector<HTMLElement>(".about-kicker");
    const anchor = intro?.querySelector<HTMLElement>(".about-anchor");
    const ropeSvg = intro?.querySelector<SVGSVGElement>(".about-rope");
    const ropePath = intro?.querySelector<SVGPathElement>(".about-rope-path");
    if (!intro || !kicker || !anchor || !ropeSvg || !ropePath) return;

    const rope = { slack: 26 };

    // Resting-position geometry in the intro's own coordinates, measured
    // with offsets so the pull's own transforms never skew it.
    const measure = () => {
        const k = offsetWithin(kicker, intro);
        const a = offsetWithin(anchor, intro);
        const introTop = offsetWithin(intro, section).y;
        ropeSvg.setAttribute(
            "viewBox",
            `0 0 ${intro.offsetWidth} ${intro.offsetHeight}`,
        );
        const kx = k.x + kicker.offsetWidth + 8;
        const ky = k.y + kicker.offsetHeight * 0.6;
        const ax = a.x + anchor.offsetWidth / 2;
        const ay = a.y + 2;
        const drop = Math.max(0, introTop + k.y - 70);
        return {
            kx,
            ky,
            ax,
            ay,
            drop,
            startX: kx + 30 - ax,
            startY: ky - drop + 60 - ay,
        };
    };
    let geo = measure();

    const drawRope = () => {
        const kx = geo.kx + Number(gsap.getProperty(kicker, "x"));
        const ky = geo.ky + Number(gsap.getProperty(kicker, "y"));
        const ax = geo.ax + Number(gsap.getProperty(anchor, "x"));
        const ay = geo.ay + Number(gsap.getProperty(anchor, "y"));
        const midY = (ky + ay) / 2 + rope.slack;
        ropePath.setAttribute("d", `M${kx},${ky} Q${(kx + ax) / 2},${midY} ${ax},${ay}`);
    };

    if (prefersReducedMotion) {
        drawRope();
        window.addEventListener("resize", () => {
            geo = measure();
            drawRope();
        });
        return;
    }

    gsap.timeline({
        defaults: { ease: "none" },
        onUpdate: drawRope,
        scrollTrigger: {
            trigger: intro,
            start: () => `top-=${geo.drop} 92%`,
            end: "top 22%",
            scrub: 0.8,
            invalidateOnRefresh: true,
            onRefreshInit: () => {
                geo = measure();
            },
            onRefresh: drawRope,
        },
    })
        // 1. At the surface: the anchor sinks, the rope pulls taut and the
        //    title tips toward it.
        .fromTo(kicker, { y: () => -geo.drop, rotation: -3 }, {
            y: () => -geo.drop,
            rotation: 4,
            duration: 0.35,
            ease: "sine.inOut",
        }, 0)
        .fromTo(anchor, {
            x: () => geo.startX,
            y: () => geo.startY,
            rotation: -30,
        }, {
            x: () => geo.startX * 0.5,
            y: () => geo.startY * 0.55,
            rotation: 12,
            duration: 0.35,
        }, 0)
        .fromTo(rope, { slack: 70 }, { slack: 0, duration: 0.35 }, 0)
        // 2. The anchor drags the title down to its resting spot.
        .to(kicker, { y: 0, duration: 0.55, ease: "power1.in" }, 0.35)
        .to(anchor, { x: 0, y: 0, rotation: 0, duration: 0.55, ease: "power1.in" }, 0.35)
        // 3. It lands: the title rights itself and the rope goes slack.
        .to(kicker, { rotation: -3, duration: 0.3, ease: "back.out(2)" }, 0.8)
        .to(rope, { slack: 26, duration: 0.2, ease: "power2.out" }, 0.9);

    drawRope();
}

// --- About: hello line, story stops on a string, word-by-word quote --------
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
    const quoteText =
        aboutSection.querySelector<HTMLElement>(".about-quote-text");

    // Split the quote into word spans so it can light up word by word.
    const quoteWords: HTMLElement[] = [];
    if (quoteText) {
        const words = (quoteText.textContent ?? "").trim().split(/\s+/);
        quoteText.textContent = "";
        words.forEach((word, i) => {
            const span = document.createElement("span");
            span.className = "quote-word";
            span.textContent = i < words.length - 1 ? `${word} ` : word;
            quoteText.appendChild(span);
            quoteWords.push(span);
        });
    }

    // The string runs from the hello down through each stop's doodle and
    // off toward the quote.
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
                return [{ x: w * 0.08, y: -90 }, ...anchors, { x: w * 0.5, y: h + 110 }];
            },
            "top 75%",
            "bottom 55%",
        );
    }

    setupAnchorPull(aboutSection);

    if (!prefersReducedMotion) {
        const hello = aboutSection.querySelector(".about-hello");
        const helloLine = aboutSection.querySelector(
            ".about-line:first-child .about-line-inner",
        );
        const helloSub = aboutSection.querySelector(".about-line--sub");
        const face = aboutSection.querySelector(".about-face");
        const underline = aboutSection.querySelector(".about-underline path");

        const helloTl = gsap.timeline({
            scrollTrigger: { trigger: hello, start: "top 80%", once: true },
        });
        if (helloLine)
            helloTl.from(helloLine, { yPercent: 110, duration: 0.9, ease: "power4.out" }, 0);
        if (face)
            helloTl.from(face, {
                scale: 0,
                rotation: -45,
                duration: 0.8,
                ease: "back.out(2.2)",
            }, 0.35);
        if (helloSub)
            helloTl.from(helloSub, { y: 30, opacity: 0, duration: 0.7, ease: "power3.out" }, 0.4);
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
            const chips = stop.querySelectorAll(".about-chips li");
            const photo = stop.querySelector<HTMLElement>(".about-photo");
            const markLine = stop.querySelector(".about-mark-line path");
            const tilt = stop.dataset.side === "right" ? 5 : -5;

            const tl = gsap.timeline({
                scrollTrigger: { trigger: stop, start: "top 80%", once: true },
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
            if (markLine)
                tl.fromTo(
                    markLine,
                    { drawSVG: "0%" },
                    { drawSVG: "100%", duration: 0.6, ease: "power2.inOut" },
                    0.95,
                );
        });

        const quoteMark = aboutSection.querySelector(".about-quote-mark");
        if (quoteMark)
            gsap.from(quoteMark, {
                scale: 0,
                rotation: -20,
                duration: 0.7,
                ease: "back.out(2.4)",
                scrollTrigger: { trigger: quoteMark, start: "top 85%", once: true },
            });
        if (quoteText && quoteWords.length)
            gsap.fromTo(
                quoteWords,
                { opacity: 0.15 },
                {
                    opacity: 1,
                    ease: "none",
                    stagger: 0.1,
                    scrollTrigger: {
                        trigger: quoteText,
                        start: "top 80%",
                        end: "bottom 50%",
                        scrub: true,
                    },
                },
            );
    }
}

// --- Ambient wave canvas --------------------------------------------------
// A few translucent sine layers drifting behind every section, giving the
// whole page a constant, gentle "underwater current" feel.
const canvas = document.getElementById("dive-canvas") as HTMLCanvasElement | null;

if (canvas) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resizeCanvas() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas!.width = width * dpr;
        canvas!.height = height * dpr;
        canvas!.style.width = `${width}px`;
        canvas!.style.height = `${height}px`;
        ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawLayer(t: number, amplitude: number, wavelength: number, offsetY: number, speed: number, alpha: number) {
        if (!ctx) return;
        ctx.beginPath();
        ctx.moveTo(0, height);
        for (let x = 0; x <= width; x += 16) {
            const y =
                offsetY +
                Math.sin(x / wavelength + t * speed) * amplitude +
                Math.sin(x / (wavelength * 0.5) + t * speed * 1.7) * (amplitude * 0.3);
            ctx.lineTo(x, y);
        }
        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.fill();
    }

    function draw(time: number) {
        if (!ctx) return;
        const t = time / 1000;
        ctx.clearRect(0, 0, width, height);
        drawLayer(t, 18, 260, height * 0.2, 0.35, 0.08);
        drawLayer(t, 24, 220, height * 0.45, 0.28, 0.06);
        drawLayer(t, 30, 300, height * 0.7, 0.22, 0.05);
    }

    resizeCanvas();

    if (prefersReducedMotion) {
        draw(0);
        window.addEventListener("resize", () => {
            resizeCanvas();
            draw(0);
        });
    } else {
        window.addEventListener("resize", resizeCanvas);

        // The canvas only shows through the underwater gradient (the white
        // hero covers it), so only animate while that area is on screen.
        let frame = 0;
        const loop = (time: number) => {
            draw(time);
            frame = requestAnimationFrame(loop);
        };
        const water = document.querySelector(".underwater-gradient");
        if (water) {
            new IntersectionObserver(([entry]) => {
                if (entry.isIntersecting && !frame) {
                    frame = requestAnimationFrame(loop);
                } else if (!entry.isIntersecting && frame) {
                    cancelAnimationFrame(frame);
                    frame = 0;
                }
            }).observe(water);
        } else {
            frame = requestAnimationFrame(loop);
        }
    }
}

// --- Bubbles: mouse trail + "diving in" splash burst -----------------------
// Moving the mouse past the home section spawns little bubbles at the
// cursor that drift up with a slight wobble and pop (fade) before they get
// far, like real bubbles rising through water. The same spawner also fuels
// a one-off burst around the screen edges the instant you cross the
// waterline, like you just fell/dove into the water.
const bubbleLayer = document.getElementById("bubble-layer");
let triggerDiveSplash: (() => void) | null = null;

if (bubbleLayer && !prefersReducedMotion) {
    const SPAWN_INTERVAL = 55; // ms between bubbles while the mouse is moving
    const MAX_BUBBLES = 90; // safety cap; higher so a splash burst isn't starved
    let lastSpawn = 0;
    let liveBubbles = 0;

    function spawnBubble(x: number, y: number) {
        if (liveBubbles >= MAX_BUBBLES) return;
        const size = gsap.utils.random(8, 20);
        const bubble = document.createElement("span");
        bubble.className = "mouse-bubble";
        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;
        bubble.style.left = `${x - size / 2}px`;
        bubble.style.top = `${y - size / 2}px`;
        bubbleLayer!.appendChild(bubble);
        liveBubbles += 1;

        const rise = gsap.utils.random(90, 220);
        const wobble = gsap.utils.random(14, 36);
        const duration = gsap.utils.random(1.4, 2.4);
        const wobbleDir = Math.random() < 0.5 ? -1 : 1;

        const tl = gsap.timeline({
            onComplete: () => {
                bubble.remove();
                liveBubbles -= 1;
            },
        });
        tl.fromTo(bubble, { scale: 0.4, opacity: 0 }, {
            scale: 1,
            opacity: 0.85,
            duration: 0.25,
            ease: "back.out(2)",
        }, 0)
            .to(bubble, {
                y: -rise,
                duration,
                ease: "power1.out",
            }, 0)
            .to(bubble, {
                x: wobble * wobbleDir,
                duration: duration * 0.5,
                ease: "sine.inOut",
            }, 0)
            .to(bubble, {
                x: 0,
                duration: duration * 0.5,
                ease: "sine.inOut",
            }, duration * 0.5)
            .to(bubble, {
                opacity: 0,
                duration: duration * 0.35,
                ease: "sine.in",
            }, duration * 0.65);
    }

    window.addEventListener(
        "mousemove",
        (event) => {
            if (!isUnderwater) return;
            const now = performance.now();
            if (now - lastSpawn < SPAWN_INTERVAL) return;
            lastSpawn = now;
            spawnBubble(event.clientX, event.clientY);
        },
        { passive: true },
    );

    // Scrolling stirs up its own little current of bubbles rising from the
    // bottom of the screen -- fast or slow, so the water always feels alive
    // while you move through the page, not just when the mouse wiggles.
    // Throttled on a fixed timer (not tied to scroll speed) so a fast flick
    // can't flood the DOM; faster scrolling just earns a couple of extra
    // bubbles per tick instead of firing more often.
    const SCROLL_SPAWN_INTERVAL = 120; // ms between scroll-triggered bubbles
    let lastScrollSpawn = 0;
    let lastScrollY = window.scrollY;

    window.addEventListener(
        "scroll",
        () => {
            const currentScrollY = window.scrollY;
            const delta = Math.abs(currentScrollY - lastScrollY);
            lastScrollY = currentScrollY;
            if (!isUnderwater) return;
            const now = performance.now();
            if (now - lastScrollSpawn < SCROLL_SPAWN_INTERVAL) return;
            lastScrollSpawn = now;

            const count = delta > 40 ? 2 : 1;
            for (let i = 0; i < count; i++) {
                const x = gsap.utils.random(0, window.innerWidth);
                const y = window.innerHeight + gsap.utils.random(0, 20);
                spawnBubble(x, y);
            }
        },
        { passive: true },
    );

    // A wide scatter of bubbles from every edge of the screen, staggered
    // slightly so they don't all pop into existence in the same frame --
    // reads like a splash the moment the page crosses the waterline.
    triggerDiveSplash = function diveSplash() {
        const w = window.innerWidth;
        const h = window.innerHeight;
        const count = 46;
        for (let i = 0; i < count; i++) {
            const edge = Math.floor(Math.random() * 3);
            let x: number;
            let y: number;
            if (edge === 0) {
                // the waterline itself, along the top edge
                x = gsap.utils.random(0, w);
                y = gsap.utils.random(-20, 60);
            } else if (edge === 1) {
                x = gsap.utils.random(-20, 40);
                y = gsap.utils.random(0, h);
            } else {
                x = gsap.utils.random(w - 40, w + 20);
                y = gsap.utils.random(0, h);
            }
            gsap.delayedCall(gsap.utils.random(0, 0.5), () => spawnBubble(x, y));
        }
    };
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
    if (depthFill && sections.length > 1) {
        const progress = (index / (sections.length - 1)) * 100;
        depthFill.style.height = `${progress}%`;
    }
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
            scrollTrigger: { trigger: projectsHead, start: "top 78%", once: true },
            onComplete: () => {
                gsap.to(letters, {
                    y: -6,
                    duration: 1.3,
                    ease: "sine.inOut",
                    stagger: { each: 0.12, repeat: -1, yoyo: true },
                });
            },
        });
        tl.from(projectsHead.querySelector(".projects-kicker"), {
            x: -30,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out",
        }, 0)
            .from(projectsHead.querySelectorAll(".projects-title-line:first-child, .projects-worth"), {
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
// the image up with a bounce and lets go; the stack fans out, the string-art
// shape draws itself, and only then does the text come in.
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
        scrollTrigger: { trigger: wrap, start: "top 72%", once: true },
    });

    lines.forEach((line, i) => {
        const at = i * 0.12;
        tl.to(line, { drawSVG: "0% 100%", duration: 0.6, ease: "power2.inOut" }, at)
            .to(line, { drawSVG: "100% 100%", duration: 0.6, ease: "power2.in" }, at + 0.45);
    });

    // Parked a screen above its card, a waiting hook would hang over the
    // previous card, so it only becomes visible for its own drop.
    tl.set(rig, { visibility: "visible" }, 0.15)
        .to(rig, { y: CATCH_DEPTH, duration: 0.6, ease: "power3.in" }, 0.15)
        .to(frame, { opacity: 1, duration: 0.15 }, 0.72)
        .to([rig, frame], {
            y: CATCH_DEPTH + 18,
            duration: 0.12,
            ease: "power2.out",
            yoyo: true,
            repeat: 1,
        }, 0.75)
        .to([rig, frame], { y: 0, duration: 0.85, ease: "back.out(1.5)" }, 1)
        .to(frame, { rotation: 0, duration: 1.1, ease: "elastic.out(1, 0.45)" }, 1)
        .to(rig, { y: above, duration: 0.55, ease: "power3.in" }, 1.85)
        .set(rig, { visibility: "hidden" });

    if (stackBack)
        tl.from(stackBack, { x: 0, y: 0, rotation: 0, duration: 0.7, ease: "back.out(2)" }, 1.9);
    if (stackOutline)
        tl.from(stackOutline, { x: 0, y: 0, rotation: 0, duration: 0.7, ease: "back.out(2)" }, 1.98);
    if (decoPath)
        tl.to(decoPath, { drawSVG: "100%", duration: 1.2, ease: "power2.inOut" }, 1.95);

    if (bignum)
        tl.from(bignum, { opacity: 0, x: isRight ? -120 : 120, duration: 1, ease: "power3.out" }, 2.05);
    if (index)
        tl.from(index, { scale: 0, opacity: 0, duration: 0.5, ease: "back.out(2.5)" }, 2.1);
    if (words.length)
        tl.from(words, { yPercent: 115, duration: 0.7, ease: "power4.out", stagger: 0.07 }, 2.2);
    if (tags.length)
        tl.from(tags, {
            y: -40,
            opacity: 0,
            rotation: (i: number) => (i % 2 ? 20 : -20),
            duration: 1.1,
            ease: "elastic.out(1, 0.4)",
            stagger: 0.1,
        }, 2.3);
    if (description)
        tl.from(description, { y: 20, opacity: 0, duration: 0.6, ease: "power2.out" }, 2.45);
    if (cta)
        tl.from(cta, { x: -16, opacity: 0, duration: 0.5, ease: "power2.out" }, 2.6);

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
    ScrollTrigger.create({
        trigger: fishZone,
        start: "top 90%",
        once: true,
        onEnter: () => {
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
            if (isRight) {
                gsap.fromTo(
                    track,
                    { x: -unitWidth },
                    { x: 0, duration, ease: "none", repeat: -1 },
                );
            } else {
                gsap.to(track, {
                    x: -unitWidth,
                    duration,
                    ease: "none",
                    repeat: -1,
                });
            }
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

