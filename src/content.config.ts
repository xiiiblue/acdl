import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

export const collections = {
  chapters: defineCollection({
    loader: glob({ pattern: '[0-9][0-9]-*.md', base: './content' }),
  }),
};
