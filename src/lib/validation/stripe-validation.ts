import z from "zod";

const stripeValidation = z.object({
	link: z.url(),
	image: z.string(),
	campaingName: z.string(),
	createdAt: z.date().optional(),
	createdBy: z.string().optional(),
});

type StripeValidation = z.infer<typeof stripeValidation>;

export { type StripeValidation, stripeValidation };
