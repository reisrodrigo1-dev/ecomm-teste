import { z } from "zod";

const baseSchema = z.object({
	paymentMethod: z.enum(["credit-card", "pix"]),
});

const pixSchema = baseSchema.extend({
	paymentMethod: z.literal("pix"),
});

const creditCardSchema = baseSchema.extend({
	paymentMethod: z.literal("credit-card"),
	cardNumber: z.coerce.string().length(16, { message: "O número do cartão precisa ter 16 digitos." }),
	cvc: z.coerce.string(),
	name: z.string(),
	expireDate: z.string(),
	document: z.string(),
	installment: z.coerce.string(),
	address: z.string()
});

const checkoutSchema = z.discriminatedUnion("paymentMethod", [
	pixSchema,
	creditCardSchema,
]);

type TCheckoutSchema = z.infer<typeof checkoutSchema>;

export { type TCheckoutSchema, checkoutSchema };
