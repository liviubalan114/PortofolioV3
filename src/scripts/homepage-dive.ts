import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
).matches;

// --- Hero hook: fishing-hook line art draws itself in on load --------------
const heroHookPath = document.querySelector<SVGPathElement>(".hero-hook-path");

if (heroHookPath) {
    if (prefersReducedMotion) {
        gsap.set(heroHookPath, { drawSVG: "100%" });
    } else {
        gsap.fromTo(
            heroHookPath,
            { drawSVG: "0%" },
            { drawSVG: "100%", duration: 1.8, ease: "power2.inOut", delay: 0.3 },
        );
    }
}

// --- About section: staggered reveal + a settling photo card --------------
// The text lines rise in one after another, the pull-quote's oversized
// quotation mark pops in with a bit of overshoot, and the photo card
// un-tilts into its resting angle -- a bit more alive than a plain fade.
const aboutSection = document.querySelector<HTMLElement>(
    ".dive-section--about",
);

if (aboutSection && !prefersReducedMotion) {
    const kicker = aboutSection.querySelector(".section-kicker");
    const heading = aboutSection.querySelector(".dive-heading");
    const paragraphs = aboutSection.querySelectorAll(".dive-sub");
    const quoteMark = aboutSection.querySelector(".about-quote-mark");
    const quoteText = aboutSection.querySelector(".about-quote p");
    const photoTileA = aboutSection.querySelector(".about-photo-tile--a");
    const photoTileB = aboutSection.querySelector(".about-photo-tile--b");
    const photoTileC = aboutSection.querySelector(".about-photo-tile--c");
    const photoString = aboutSection.querySelector(
        ".about-photo-string-path",
    );
    const stringPath = aboutSection.querySelector<SVGPathElement>(
        ".about-string-path",
    );

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: aboutSection,
            start: "top 70%",
            once: true,
        },
    });

    if (kicker)
        tl.from(
            kicker,
            { y: 28, opacity: 0, scale: 0.9, duration: 0.65, ease: "power2.out" },
            0,
        );
    if (heading)
        tl.from(heading, { y: 24, opacity: 0, duration: 0.6 }, 0.55);
    if (stringPath)
        tl.fromTo(
            stringPath,
            { drawSVG: "0%" },
            { drawSVG: "100%", duration: 0.9, ease: "power2.inOut" },
            0.65,
        );
    if (paragraphs.length)
        tl.from(
            paragraphs,
            { y: 20, opacity: 0, duration: 0.55, stagger: 0.12 },
            0.7,
        );
    if (photoString)
        tl.from(
            photoString,
            { opacity: 0, duration: 0.6, ease: "power1.out" },
            0.1,
        );
    if (photoTileA)
        tl.from(
            photoTileA,
            {
                rotate: -32,
                scale: 0.6,
                opacity: 0,
                duration: 0.7,
                ease: "back.out(1.7)",
            },
            0.2,
        );
    if (photoTileB)
        tl.from(
            photoTileB,
            {
                rotate: 30,
                scale: 0.6,
                opacity: 0,
                duration: 0.7,
                ease: "back.out(1.7)",
            },
            0.32,
        );
    if (photoTileC)
        tl.from(
            photoTileC,
            {
                rotate: -29,
                scale: 0.6,
                opacity: 0,
                duration: 0.7,
                ease: "back.out(1.7)",
            },
            0.44,
        );
    if (quoteMark)
        tl.from(
            quoteMark,
            { scale: 0, opacity: 0, duration: 0.5, ease: "back.out(2.4)" },
            0.55,
        );
    if (quoteText)
        tl.from(quoteText, { y: 14, opacity: 0, duration: 0.5 }, 0.65);

    // A slow, gentle up/down drift on each tile, each with its own
    // duration/delay so the three never sync up -- keeps the photo
    // cluster feeling alive instead of static once revealed.
    const floaters = [photoTileA, photoTileB, photoTileC];
    floaters.forEach((tile, i) => {
        if (!tile) return;
        gsap.to(tile, {
            y: i % 2 === 0 ? "+=10" : "-=10",
            duration: 2.4 + i * 0.4,
            delay: i * 0.3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
        });
    });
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

    function render(time: number) {
        if (!ctx) return;
        const t = time / 1000;
        ctx.clearRect(0, 0, width, height);
        drawLayer(t, 18, 260, height * 0.2, 0.35, 0.08);
        drawLayer(t, 24, 220, height * 0.45, 0.28, 0.06);
        drawLayer(t, 30, 300, height * 0.7, 0.22, 0.05);
        requestAnimationFrame(render);
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    if (!prefersReducedMotion) {
        requestAnimationFrame(render);
    } else {
        render(0);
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

    window.addEventListener("mousemove", (event) => {
        if (!isUnderwater) return;
        const now = performance.now();
        if (now - lastSpawn < SPAWN_INTERVAL) return;
        lastSpawn = now;
        spawnBubble(event.clientX, event.clientY);
    });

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

// --- Hero entrance + scroll cue -------------------------------------------
if (!prefersReducedMotion) {
    gsap.from(".dive-section--home .section-kicker", {
        opacity: 0,
        y: 16,
        duration: 0.7,
        ease: "power3.out",
    });
    gsap.from(".dive-section--home .dive-title", {
        opacity: 0,
        y: 24,
        duration: 0.8,
        delay: 0.1,
        ease: "power3.out",
    });
    gsap.from(".dive-section--home .dive-sub", {
        opacity: 0,
        y: 20,
        duration: 0.7,
        delay: 0.25,
        ease: "power3.out",
    });
    gsap.to(".dive-cue i", {
        y: 8,
        repeat: -1,
        yoyo: true,
        duration: 1.1,
        ease: "sine.inOut",
    });
}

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

// --- Fish hooks: each project card gets reeled up into place --------------
// Each hook falls fast from way above, grabs its card, and drags it into
// place within a short scroll window; columns are staggered slightly so the
// hooks feel like a relay (one grabs, then the next one over starts) rather
// than every card in a row snapping in unison.
const projectWraps = Array.from(
    document.querySelectorAll<HTMLElement>(".project-card-wrap"),
);

if (projectWraps.length) {
    projectWraps.forEach((wrap, i) => {
        const rope = wrap.querySelector<HTMLElement>(".hook-rope");
        const hookIcon = wrap.querySelector<HTMLElement>(".hook-icon");
        const card = wrap.querySelector<HTMLElement>(".project-card");
        if (!rope || !hookIcon || !card) return;

        if (prefersReducedMotion) {
            // Skip the animation entirely; leave the card in its natural place.
            return;
        }

        // Odd columns start their fall a little later than even columns, so
        // side-by-side cards don't get hooked at the exact same instant.
        const isOffset = i % 2 === 1;
        const start = isOffset ? "top 82%" : "top 95%";
        const end = isOffset ? "top 50%" : "top 63%";

        gsap.timeline({
            scrollTrigger: {
                trigger: wrap,
                start,
                end,
                scrub: 0.3,
            },
        })
            .fromTo(
                rope,
                { scaleY: 0 },
                { scaleY: 1, ease: "none" },
                0,
            )
            .fromTo(
                hookIcon,
                { opacity: 0, y: -10 },
                { opacity: 1, y: 0, ease: "none" },
                0.05,
            )
            .fromTo(
                card,
                { y: 90, opacity: 0, rotate: -2 },
                { y: 0, opacity: 1, rotate: 0, ease: "none" },
                0.25,
            )
            .to(rope, { scaleY: 0.55, ease: "none" }, 0.65)
            .to(hookIcon, { opacity: 0, ease: "none" }, 0.75);
    });
}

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

