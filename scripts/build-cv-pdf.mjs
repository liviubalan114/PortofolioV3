// Turns the CV page (/cv) into the downloadable PDF in public/.
//
//   npm run cv:pdf
//
// Builds the site, serves it with `astro preview`, opens /cv in a headless
// browser with reduced motion (so nothing is mid-animation) and prints it to
// one A4 page using the page's own print styles. If the text has grown too
// long for one page, it shrinks the page a little until it fits and says so.
// Run it again after editing src/data/cv.ts, then commit the new PDF.
import { copyFile, mkdir, readFile, stat, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { build, preview } from "astro";
import { chromium } from "playwright";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

// Where the PDF goes comes from `pdf:` in src/data/cv.ts, the site's base
// path from astro.config.mjs -- so there's only one place to change either.
const cvSource = await readFile(resolve(root, "src/data/cv.ts"), "utf8");
const pdfPath = cvSource.match(/^\s*pdf:\s*"([^"]+)"/m)?.[1];
if (!pdfPath) {
    console.error('Set `pdf: "cv/Your-CV.pdf"` in src/data/cv.ts first.');
    process.exit(1);
}
const config = await readFile(resolve(root, "astro.config.mjs"), "utf8");
const base = (config.match(/\bbase\s*[:=]\s*['"]([^'"]*)['"]/)?.[1] ?? "").replace(/\/$/, "");

const out = resolve(root, "public", pdfPath);
await mkdir(dirname(out), { recursive: true });

console.log("Building the site…");
await build({ root, logLevel: "warn" });

const server = await preview({ root, logLevel: "warn", server: { port: 4329 } });
try {
    const browser = await chromium.launch();
    try {
        const page = await browser.newPage({
            reducedMotion: "reduce",
            viewport: { width: 1280, height: 900 },
        });
        await page.goto(`http://localhost:${server.port}${base}/cv/`, {
            waitUntil: "networkidle",
        });
        await page.evaluate(() => document.fonts.ready);
        // Lazy images (my photo) have to be loaded before printing, or the
        // page lays out differently while they come in.
        await page.evaluate(() =>
            Promise.all(
                [...document.images].map((img) => {
                    img.loading = "eager";
                    return img.complete ? null : img.decode().catch(() => null);
                }),
            ),
        );
        await page.waitForTimeout(300);
        const print = (scale) =>
            page.pdf({
                format: "A4",
                printBackground: true,
                preferCSSPageSize: true,
                tagged: true,
                outline: true,
                scale,
            });
        let scale = 1;
        let pdf = await print(scale);
        while (countPages(pdf) > 1 && scale > 0.86) {
            scale = Math.round((scale - 0.02) * 100) / 100;
            pdf = await print(scale);
        }
        if (scale < 1) {
            console.warn(
                `The CV is a bit too long for one A4 page: shrunk to ${Math.round(scale * 100)}% to fit. ` +
                    "Shortening some text in src/data/cv.ts keeps it readable.",
            );
        }
        if (countPages(pdf) > 1) {
            console.warn("Still more than one page -- the text needs to be shorter.");
        }
        await writeFile(out, pdf);
    } finally {
        await browser.close();
    }
} finally {
    await server.stop();
}

// The build ran before the PDF existed: drop it into dist/ too, so a local
// `npm run preview` serves it straight away (deploys build from public/).
await mkdir(dirname(resolve(root, "dist", pdfPath)), { recursive: true });
await copyFile(out, resolve(root, "dist", pdfPath));

const { size } = await stat(out);
console.log(`Saved public/${pdfPath} — ${countPages(await readFile(out))} page(s), ${Math.round(size / 1024)} KB`);

function countPages(pdf) {
    return (Buffer.from(pdf).toString("latin1").match(/\/Type\s*\/Page[^s]/g) ?? []).length;
}
