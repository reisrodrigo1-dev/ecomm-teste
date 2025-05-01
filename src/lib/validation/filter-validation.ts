import { z } from "zod";

const filterValidation = z.object({
	categories: z.array(
		z.object({
			title: z.string(),
			selected: z.boolean(),
			value: z.string(),
			qty: z.number(),
		}),
	),
	subcategories: z.array(
		z.object({
			title: z.string(),
			selected: z.boolean(),
			value: z.string(),
		}),
	),
});

type FilterSchema = z.infer<typeof filterValidation>;

export { filterValidation, type FilterSchema };
