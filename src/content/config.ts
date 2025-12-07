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

const skills = defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/skills' }),
    schema: z.object({
        name: z.string(),
        category: z.enum(['design', 'development', 'tools']),
        proficiency: z.enum(['beginner', 'intermediate', 'advanced']),
        description: z.string(),
        order: z.number(),
    }),
});

export const collections = {
    projects,
    art,
    skills,
};
