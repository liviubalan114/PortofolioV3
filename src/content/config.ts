import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
    schema: z.object({
        title: z.string(),
        description: z.string(),
        date: z.string(),
    }),
});

const art = defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/art' }),
    schema: z.object({
        title: z.string(),
        description: z.string(),
        date: z.string(),
    }),
});

export const collections = {
    projects,
    art,
};
