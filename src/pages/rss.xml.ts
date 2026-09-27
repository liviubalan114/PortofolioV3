import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

const base = '/PortofolioV3';

export async function GET(context: APIContext) {
    const projects = await getCollection('projects');

    const allContent = projects.sort((a, b) => {
        return new Date(b.data.date).getTime() - new Date(a.data.date).getTime();
    });

    return rss({
        title: 'Balan Liviu Portfolio',
        description: 'Latest projects and artworks from Balan Liviu, Devine student',
        site: context.site ?? 'https://liviubalan114.github.io',
        items: allContent.map((item) => ({
            title: item.data.title,
            description: item.data.description,
            pubDate: new Date(item.data.date),
            link: `${base}/${item.collection}/${item.id}/`,
        })),
        customData: `<language>en-us</language>`,
    });
}
