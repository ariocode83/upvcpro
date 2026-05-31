import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishDate: z.date(),
    readTime: z.string(),
    category: z.enum(['panduan', 'harga', 'tips', 'portofolio']),
    featured: z.boolean().default(false),
    image: z.string().optional(),
  }),
});

const portofolio = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    location: z.string(),
    category: z.enum(['hunian', 'komersial', 'renovasi']),
    bukaanCount: z.number(),
    productTypes: z.array(z.string()),
    completedDate: z.date(),
    featured: z.boolean().default(false),
    beforeImage: z.string().optional(),
    afterImage: z.string().optional(),
  }),
});

export const collections = { blog, portofolio };
