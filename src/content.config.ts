import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projectCollection = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      id: z.string(),
      title: z.string(),
      description: z.string(),
      publishDate: z.coerce.date(),
      cover: image(),
      screenshots: image().array().optional(),
      screenshotCaptions: z.string().array().optional(),
      techs: z.string().array(),
      category: z.array(reference("categoriesProjects")),
      url: z.url().optional(),
      urlLabel: z.string().optional(),
      author: reference("authors"),
      result: z.string().optional(),
      isRelevant: z.boolean(),
      isVisible: z.boolean().default(true),
      isFeaturedHome: z.boolean().optional(),
      isFeaturedBanner: z.boolean().optional(),
      academic: z
        .object({
          role: z.string().optional(),
          collaborators: z.string().array().optional(),
          milestones: z
            .array(
              z.object({
                date: z.string(),
                event: z.string(),
                location: z.string().optional(),
                result: z.string().optional(),
              }),
            )
            .optional(),
          evidences: z
            .array(
              z.object({
                label: z.string(),
                type: z.string(),
                date: z.string().optional(),
                url: z.url().optional(),
                image: image().optional(),
              }),
            )
            .optional(),
          videos: z
            .array(
              z.object({
                label: z.string(),
                caption: z.string().optional(),
                url: z.url().optional(),
                assetKey: z.string().optional(),
              }),
            )
            .optional(),
          galleries: z
            .array(
              z.object({
                title: z.string(),
                description: z.string().optional(),
                images: image().array().optional(),
                assetDirectory: z.string().optional(),
                captions: z.string().array().optional(),
                captionPrefix: z.string().optional(),
              }),
            )
            .optional(),
        })
        .optional(),
    }),
});

const authorCollection = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/authors" }),
  schema: () =>
    z.object({
      id: z.string(),
      name: z.string(),
    }),
});

const categoryCollection = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/categories" }),
  schema: () =>
    z.object({
      id: z.string(),
      name: z.string(),
    }),
});

const categoryProjectCollection = defineCollection({
  loader: glob({
    pattern: "**/*.json",
    base: "./src/content/categoriesProjects",
  }),
  schema: () =>
    z.object({
      id: z.string(),
      nameEs: z.string(),
      nameEn: z.string(),
    }),
});

const blogCollection = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blogs" }),
  schema: ({ image }) =>
    z.object({
      id: z.string(),
      title: z.string(),
      description: z.string(),
      publishDate: z.coerce.date(),
      cover: image(),
      techs: z.string().array(),
      category: reference("categories"),
      url: z.url(),
      author: reference("authors"),
    }),
});

export const collections = {
  projects: projectCollection,
  authors: authorCollection,
  categories: categoryCollection,
  blogs: blogCollection,
  categoriesProjects: categoryProjectCollection,
};
