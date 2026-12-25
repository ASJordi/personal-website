import { z, defineCollection, type SchemaContext } from "astro:content";
import { glob } from "astro/loaders";

const blogSchema = ({ image }: SchemaContext) => z.object({
	title: z.string(),
	description: z.string(),
	pubDate: z.coerce.date(),
	updatedDate: z.string().optional(),
	badge: z.string().optional(),
	tags: z.array(z.string()).refine(items => new Set(items).size === items.length, {
		message: 'tags must be unique',
	}).optional(),
	heroImage: image(),
});

const storeSchema = ({ image }: SchemaContext) => z.object({
	title: z.string(),
	description: z.string(),
	custom_link_label: z.string(),
	custom_link: z.string().optional(),
	updatedDate: z.coerce.date(),
	pricing: z.string().optional(),
	oldPricing: z.string().optional(),
	badge: z.string().optional(),
	checkoutUrl: z.string().optional(),
	heroImage: image(),
});

export type BlogSchema = z.infer<ReturnType<typeof blogSchema>>;
export type StoreSchema = z.infer<ReturnType<typeof storeSchema>>;

const blogCollection = defineCollection({
	loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: "./src/content/blog" }),
	schema: blogSchema,
});

const storeCollection = defineCollection({
	loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: "./src/content/store" }),
	schema: storeSchema,
});

export const collections = {
	'blog': blogCollection,
	'store': storeCollection
};
