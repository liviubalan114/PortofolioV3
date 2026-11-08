import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
    // Each project has an image folder (src/assets/projects/<slug>/) and a
    // video folder (public/projects/<slug>/).
    // `cover` is a path relative to the .md file, e.g.
    //   cover: "../../assets/projects/memome/cover.png"
    // `coverVideo` / `coverPoster` are optional short silent loops that
    // replace the still image; paths are inside /public, e.g.
    //   coverVideo: "projects/memome/preview.mp4"
    schema: ({ image }) =>
        z.object({
            title: z.string(),
            description: z.string(),
            date: z.string(),
            tags: z.array(z.string()).optional(),
            cover: image().optional(),
            coverAlt: z.string().optional(),
            coverVideo: z.string().optional(),
            coverPoster: z.string().optional(),
            // Full-quality stills shown in a gallery at the end of the page;
            // clicking one opens it big. `src` is relative to the .md file.
            gallery: z
                .array(
                    z.object({
                        src: image(),
                        alt: z.string(),
                        caption: z.string().optional(),
                    }),
                )
                .optional(),
            // Project page facts row + toolkit + links (all optional; a
            // section only shows up when it has content).
            year: z.string().optional(),
            role: z.string().optional(),
            team: z.string().optional(),
            duration: z.string().optional(),
            tools: z.array(z.string()).optional(),
            links: z
                .object({
                    live: z.string().optional(),
                    figma: z.string().optional(),
                    figjam: z.string().optional(),
                    behance: z.string().optional(),
                    video: z.string().optional(),
                    github: z.string().optional(),
                    // A group project's repo you didn't code in yourself.
                    teamRepo: z.string().optional(),
                    instagram: z.string().optional(),
                    other: z.string().optional(),
                })
                .optional(),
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
    skills,
};
