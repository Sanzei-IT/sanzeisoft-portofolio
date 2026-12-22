import { z } from "zod"
import { defaultSchema, defineCollection, defineConfig, fields } from "v0-cms/config"

export default defineConfig({
  collections: {
    projects: defineCollection({
      label: "Project archive",
      schema: defaultSchema.extend({
        category: z.enum(["Organizations", "Technology", "E-Commerce", "Fintech", "Creative", "Education", "Business", "Personal Builds", "Experiments"]),
        image: fields.image().optional(),
        link: fields.url().optional(),
        tags: fields.tags().default([]),
        featured: z.boolean().default(false),
      }),
    }),
  },
})
