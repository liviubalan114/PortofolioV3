import { gsap } from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

gsap.registerPlugin(DrawSVGPlugin);

// --- Loading screen: colour logo pops in, then a swarm of teal versions of
// the underwater mouse-trail bubbles surges up from the bottom (same pop,
// rise, sway and fade as the real ones, just bigger and many more). As the
// swarm passes over the logo, the logo and white backdrop dissolve, so the
// bubbles carry on rising over the real site before popping.
// Plays once per browser tab session (sessionStorage) so clicking between
// pages doesn't replay the whole thing on every single navigation.
const preloader = document.getElementById("preloader");

// Page scripts wait for this before starting their entrance animations, so
// nothing plays hidden under the loading screen. The flag covers scripts
// that load after the event has already fired.
function announceReveal() {
    if (document.documentElement.dataset.revealed) return;
    document.documentElement.dataset.revealed = "true";
    window.dispatchEvent(new Event("site:revealed"));
}

if (!preloader) announceReveal();

if (preloader) {
    const backdrop =
        preloader.querySelector<HTMLElement>(".preloader-backdrop");
    const markWrap =
        preloader.querySelector<HTMLElement>(".preloader-mark-wrap");
    const markSvg = markWrap?.querySelector("svg") ?? null;
    const accents = markSvg
        ? Array.from(
            markSvg.querySelectorAll<SVGElement>(
                "path[stroke], circle[stroke]",
            ),
        )
        : [];
    const bubblesContainer =
        preloader.querySelector<HTMLElement>(".preloader-bubbles");

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
    ).matches;
    const alreadyVisited = sessionStorage.getItem("hasSeenPreloader");
    // TEMP: force replay on every refresh for testing. Restore
    // `alreadyVisited` to the condition below when done testing.
    void alreadyVisited;

    function revealSite() {
        preloader?.remove();
        document.documentElement.classList.remove("is-loading");
        announceReveal();
    }

    if (prefersReducedMotion) {
        revealSite();
    } else {
        sessionStorage.setItem("hasSeenPreloader", "1");
        document.documentElement.classList.add("is-loading");

        if (accents.length) {
            gsap.set(accents, { drawSVG: "0%" });
        }

        const tl = gsap.timeline({ onComplete: revealSite });

        if (markWrap) {
            tl.fromTo(
                markWrap,
                { scale: 0.5, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.9, ease: "back.out(1.6)" },
                0,
            );
        }

        if (accents.length) {
            tl.to(
                accents,
                { drawSVG: "100%", duration: 0.6, ease: "power2.inOut" },
                0.35,
            );
        }

        tl.addLabel("rise", "+=0.45");

        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const BUBBLE_COUNT = 44;
        const SWARM_SPREAD = 1; // seconds over which bubbles set off
        let swarmEnd = 0;

        if (bubblesContainer) {
            for (let i = 0; i < BUBBLE_COUNT; i++) {
                // Mostly mid-size bubbles with a few big ones and some small
                // ones mixed in, like the burst when you dive in.
                const roll = Math.random();
                const size =
                    roll < 0.2
                        ? gsap.utils.random(0.18, 0.28) * vw
                        : roll < 0.7
                            ? gsap.utils.random(0.07, 0.14) * vw
                            : gsap.utils.random(0.025, 0.05) * vw;

                // Even spread across the width (one slot each) plus jitter,
                // so the swarm always covers the whole screen.
                const centerX =
                    ((i + gsap.utils.random(0, 1)) / BUBBLE_COUNT) * vw;
                const startTop = vh + gsap.utils.random(-0.08, 0.2) * vh;

                const bubble = document.createElement("span");
                bubble.className = "preloader-bubble";
                bubble.style.fontSize = `${size}px`;
                bubble.style.left = `${centerX - size / 2}px`;
                bubble.style.top = `${startTop}px`;
                bubblesContainer.appendChild(bubble);

                // Same motion recipe as the underwater mouse bubbles, scaled
                // up: pop in, rise while slowing, sway out and back, then pop
                // (fade) near the top -- they travel the whole screen, so
                // they're still rising over the site after the reveal.
                const start = gsap.utils.random(0, SWARM_SPREAD);
                const duration = gsap.utils.random(2.2, 3);
                const rise = startTop + size + gsap.utils.random(0, 0.1) * vh;
                const wobble =
                    gsap.utils.random(0.15, 0.4) *
                    size *
                    (Math.random() < 0.5 ? -1 : 1);
                const at = (offset = 0) => `rise+=${start + offset}`;

                tl.fromTo(
                    bubble,
                    { scale: 0.4, opacity: 0 },
                    { scale: 1, opacity: 0.85, duration: 0.25, ease: "back.out(2)" },
                    at(),
                )
                    .to(bubble, { y: -rise, duration, ease: "power1.out" }, at())
                    .to(
                        bubble,
                        { x: wobble, duration: duration * 0.5, ease: "sine.inOut" },
                        at(),
                    )
                    .to(
                        bubble,
                        { x: 0, duration: duration * 0.5, ease: "sine.inOut" },
                        at(duration * 0.5),
                    )
                    .to(
                        bubble,
                        { opacity: 0, duration: duration * 0.3, ease: "sine.in" },
                        at(duration * 0.7),
                    );

                swarmEnd = Math.max(swarmEnd, start + duration);
            }
        }

        // Leading bubbles reach mid-screen ~0.6s in: the logo lifts and
        // dissolves into them first, then (once it's gone, so the logo and
        // site never overlap) the backdrop fades while the swarm is at its
        // densest, and the bubbles carry on rising over the real site.
        if (markWrap) {
            tl.to(
                markWrap,
                { opacity: 0, scale: 1.06, y: "-5vh", duration: 0.55, ease: "sine.in" },
                "rise+=0.45",
            );
        }
        if (backdrop) {
            tl.to(
                backdrop,
                { autoAlpha: 0, duration: 0.9, ease: "sine.inOut" },
                "rise+=0.95",
            );
        }
        tl.call(announceReveal, [], "rise+=1.05");
        tl.set(preloader, { pointerEvents: "none" }, "rise+=1.2");
        tl.call(
            () => document.documentElement.classList.remove("is-loading"),
            [],
            "rise+=1.4",
        );

        tl.to({}, { duration: Math.max(swarmEnd, 1.9) }, "rise");
    }
}
