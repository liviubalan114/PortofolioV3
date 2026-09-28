import { gsap } from "gsap";

// --- Nav link hover: smooth color + lift on every page ---------------------
// Color always shifts to pink (that's not "motion"), the lift is skipped for
// users who prefer reduced motion. Works on the showreel pill too since its
// border uses currentColor, so it picks up the same pink automatically.
const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
).matches;

const NAV_HOVER_COLOR = "#ff4d8d";

document
    .querySelectorAll<HTMLAnchorElement>(".nav-links a")
    .forEach((link) => {
        const restColor = getComputedStyle(link).color;

        const hoverIn = () => {
            gsap.to(link, {
                color: NAV_HOVER_COLOR,
                y: prefersReducedMotion ? 0 : -3,
                duration: 0.3,
                ease: "power2.out",
            });
        };

        const hoverOut = () => {
            gsap.to(link, {
                color: restColor,
                y: 0,
                duration: 0.3,
                ease: "power2.out",
            });
        };

        link.addEventListener("mouseenter", hoverIn);
        link.addEventListener("mouseleave", hoverOut);
        link.addEventListener("focus", hoverIn);
        link.addEventListener("blur", hoverOut);
    });
