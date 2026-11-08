// @ts-check
import { defineConfig } from 'astro/config';

// The site lives at the root of balanliviu.be.
const base = '/';

// https://astro.build/config
export default defineConfig({
    site: 'https://balanliviu.be',
    base,
    redirects: {
        '/about': '/#about',
    },
});
