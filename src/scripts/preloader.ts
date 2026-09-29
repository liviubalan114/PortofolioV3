import { gsap } from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

gsap.registerPlugin(DrawSVGPlugin);

// --- Loading screen: colour logo pops in, then a row of the site's own
// glassy "underwater" bubbles rises up from the bottom and sweeps over the
// logo -- right as they pass, the preloader dissolves and the real site is
// revealed underneath, like breaking the surface of water.
// Plays once per browser tab session (sessionStorage) so clicking between
// pages doesn't replay the whole thing on every single navigation.
const preloader = document.getElementById("preloader");

if (preloader) {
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
    const bubbles = Array.from(
        preloader.querySelectorAll<HTMLElement>(".preloader-bubble"),
    );

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
    ).matches;
    const alreadyVisited = sessionStorage.getItem("hasSeenPreloader");

    function revealSite() {
        preloader?.remove();
        document.documentElement.classList.remove("is-loading");
    }

    if (prefersReducedMotion || alreadyVisited) {
        revealSite();
    } else {
        sessionStorage.setItem("hasSeenPreloader", "1");
        document.documentElement.classList.add("is-loading");

        if (accents.length) {
            gsap.set(accents, { drawSVG: "0%" });
        }

        const tl = gsap.timeline({ onComplete: revealSite });

        // The whole mark pops in as one unit.
        if (markWrap) {
            tl.fromTo(
                markWrap,
                { scale: 0.5, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.9, ease: "back.out(1.6)" },
                0,
            );
        }

        // The hook loop + eye dot trace themselves in as the pop settles.
        if (accents.length) {
            tl.to(
                accents,
                { drawSVG: "100%", duration: 0.6, ease: "power2.inOut" },
                0.35,
            );
        }

        // Hold on the fully-formed logo for a beat.
        tl.to({}, { duration: 0.45 });

        if (bubbles.length) {
            tl.set(bubbles, { opacity: 1 }).to(bubbles, {
                y: "-160vh",
                duration: 1.3,
                ease: "power2.in",
                stagger: 0.08,
            });

            // The reveal happens mid-surge, as if the bubbles carry the page
            // up with them.
            tl.to(
                markWrap,
                { opacity: 0, duration: 0.4, ease: "power1.in" },
                "-=1",
            ).to(
                preloader,
                { autoAlpha: 0, duration: 0.6, ease: "power2.inOut" },
                "-=0.75",
            );
        } else {
            tl.to(preloader, {
                autoAlpha: 0,
                duration: 0.6,
                ease: "power2.inOut",
            });
        }
    }
}
