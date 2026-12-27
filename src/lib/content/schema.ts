import { z } from "zod";

export const contentStatusSchema = z.enum(["draft", "published", "archived"]);
export const contentKindSchema = z.enum(["page", "service", "project", "article"]);

export const contentRecordSchema = z.object({
  id: z.string().uuid().optional(),
  kind: contentKindSchema,
  title: z.string().trim().min(1).max(160),
  slug: z.string().trim().min(1).max(180).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  summary: z.string().trim().max(320).default(""),
  body: z.record(z.string(), z.unknown()).default({}),
  featured_image: z.string().url().nullable().default(null),
  image_alt: z.string().trim().max(250).default(""),
  category: z.string().trim().max(80).nullable().default(null),
  tags: z.array(z.string().trim().max(40)).max(12).default([]),
  seo_title: z.string().trim().max(70).default(""),
  seo_description: z.string().trim().max(170).default(""),
  status: contentStatusSchema.default("draft"),
  published_at: z.string().datetime().nullable().default(null),
});

export type ContentRecordInput = z.input<typeof contentRecordSchema>;
export type ContentRecord = z.output<typeof contentRecordSchema>;
