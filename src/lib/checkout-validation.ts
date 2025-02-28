import { z } from "zod";

const baseSchema = z.object({
	paymentMethod: z.enum(["card", "pix", "billet"]),
});

const pixSchema = baseSchema.extend({
	paymentMethod: z.literal("pix"),
});

const billetSchema = baseSchema.extend({
	paymentMethod: z.literal("billet"),
});

const creditCardSchema = baseSchema.extend({
	address: z.string(),
	cardNumber: z.coerce
		.string()
		.min(6)
		.length(19, { message: "O número do cartão precisa ter 16 digitos." })
		.regex(/\D\/g/),
	cvc: z.coerce
		.string()
		.min(3, { message: "Deve conter 3 digitos ou 4" })
		.max(4)
		.regex(/\D\/g/),
	document: z.string().length(14).regex(/\D\/g/),
	expireDate: z.string().length(5).nonempty(),
	installment: z.coerce.string().min(1).max(12),
	name: z.string(),
	cardType: z.enum(["recurrent", "credit"]),
	paymentMethod: z.literal("card"),
});

const checkoutSchema = z.discriminatedUnion("paymentMethod", [
	pixSchema,
	creditCardSchema,
	billetSchema,
]);

type TCheckoutSchema = z.infer<typeof checkoutSchema>;

export { type TCheckoutSchema, checkoutSchema };
