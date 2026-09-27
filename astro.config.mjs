// @ts-check
import { defineConfig } from 'astro/config';

const base = '/PortofolioV3';

// https://astro.build/config
export default defineConfig({
    site: 'https://liviubalan114.github.io',
    base,
    redirects: {
        '/about': `${base}/#about`,
    },
});
