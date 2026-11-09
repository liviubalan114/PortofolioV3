import { gsap } from "gsap";

// Shared underwater effects, used by the homepage dive and the project pages
// so the water feels the same everywhere.

// --- Ambient current canvas -------------------------------------------------
// A few translucent sine layers drifting slowly, giving the water a constant,
// gentle "underwater current" feel. Only animates while `water` is on screen.
export function createCurrentCanvas(
    canvas: HTMLCanvasElement,
    water: Element | null,
    reducedMotion: boolean,
) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resizeCanvas() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawLayer(
        t: number,
        amplitude: number,
        wavelength: number,
        offsetY: number,
        speed: number,
        alpha: number,
    ) {
        if (!ctx) return;
        ctx.beginPath();
        ctx.moveTo(0, height);
        for (let x = 0; x <= width; x += 16) {
            const y =
                offsetY +
                Math.sin(x / wavelength + t * speed) * amplitude +
                Math.sin(x / (wavelength * 0.5) + t * speed * 1.7) *
                    (amplitude * 0.3);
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

    if (reducedMotion) {
        draw(0);
        window.addEventListener("resize", () => {
            resizeCanvas();
            draw(0);
        });
        return;
    }

    window.addEventListener("resize", resizeCanvas);

    let frame = 0;
    const loop = (time: number) => {
        draw(time);
        frame = requestAnimationFrame(loop);
    };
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

// --- Bubbles: mouse trail, scroll current and "diving in" splash ------------
// Moving the mouse underwater spawns little bubbles at the cursor that drift
// up with a slight wobble and pop (fade) before they get far. Scrolling stirs
// up bubbles rising from the bottom of the screen, and `splash()` fires a
// burst around the screen edges -- for the moment you cross the waterline.
// `canSpawnAt(x, y)` decides whether a point on screen is underwater.
export function createBubbles(
    layer: HTMLElement,
    canSpawnAt: (x: number, y: number) => boolean,
) {
    // The page content sits in its own stacking context (.dive-page is
    // isolated), which trapped the bubbles under the footer. Living straight
    // on <body> lets them float over the footer too, still under the nav.
    if (layer.parentElement !== document.body) document.body.appendChild(layer);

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
        layer.appendChild(bubble);
        liveBubbles += 1;

        const rise = gsap.utils.random(90, 220);
        const wobble = gsap.utils.random(14, 36);
        const duration = gsap.utils.random(1.4, 2.4);
        const wobbleDir = Math.random() < 0.5 ? -1 : 1;

        gsap.timeline({
            onComplete: () => {
                bubble.remove();
                liveBubbles -= 1;
            },
        })
            .fromTo(
                bubble,
                { scale: 0.4, opacity: 0 },
                { scale: 1, opacity: 0.85, duration: 0.25, ease: "back.out(2)" },
                0,
            )
            .to(bubble, { y: -rise, duration, ease: "power1.out" }, 0)
            .to(
                bubble,
                { x: wobble * wobbleDir, duration: duration * 0.5, ease: "sine.inOut" },
                0,
            )
            .to(
                bubble,
                { x: 0, duration: duration * 0.5, ease: "sine.inOut" },
                duration * 0.5,
            )
            .to(
                bubble,
                { opacity: 0, duration: duration * 0.35, ease: "sine.in" },
                duration * 0.65,
            );
    }

    window.addEventListener(
        "mousemove",
        (event) => {
            if (!canSpawnAt(event.clientX, event.clientY)) return;
            const now = performance.now();
            if (now - lastSpawn < SPAWN_INTERVAL) return;
            lastSpawn = now;
            spawnBubble(event.clientX, event.clientY);
        },
        { passive: true },
    );

    // Throttled on a fixed timer (not tied to scroll speed) so a fast flick
    // can't flood the DOM; faster scrolling just earns an extra bubble.
    const SCROLL_SPAWN_INTERVAL = 120;
    let lastScrollSpawn = 0;
    let lastScrollY = window.scrollY;

    window.addEventListener(
        "scroll",
        () => {
            const currentScrollY = window.scrollY;
            const delta = Math.abs(currentScrollY - lastScrollY);
            lastScrollY = currentScrollY;
            const now = performance.now();
            if (now - lastScrollSpawn < SCROLL_SPAWN_INTERVAL) return;

            const count = delta > 40 ? 2 : 1;
            let spawned = false;
            for (let i = 0; i < count; i++) {
                const x = gsap.utils.random(0, window.innerWidth);
                const y = window.innerHeight + gsap.utils.random(0, 20);
                if (!canSpawnAt(x, window.innerHeight - 1)) continue;
                spawnBubble(x, y);
                spawned = true;
            }
            if (spawned) lastScrollSpawn = now;
        },
        { passive: true },
    );

    // A wide scatter of bubbles from the top and side edges, staggered so
    // they don't all appear in the same frame -- reads like a splash.
    function splash() {
        const w = window.innerWidth;
        const h = window.innerHeight;
        for (let i = 0; i < 46; i++) {
            const edge = Math.floor(Math.random() * 3);
            let x: number;
            let y: number;
            if (edge === 0) {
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
    }

    return { spawnBubble, splash };
}
