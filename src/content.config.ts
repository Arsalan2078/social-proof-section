import { defineCollection } from "astro:content";
import { file } from "astro/loaders";
import { z } from "astro/zod";

const testimonials = defineCollection({
  loader: file("src/content/testimonials.json"),
  schema: z.object({
    id: z.number(),
    icon: z.string(),
    customer: z.string(),
    testimonial: z.string(),
  }),
});

export const collections = { testimonials };
