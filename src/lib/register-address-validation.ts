import { z } from "zod";

const registerAddressValidation = z.object({
	postalCode: z.string(),
	isMainAddress: z.boolean().default(false),
	state: z.string(),
	city: z.string(),
	number: z.string(),
	complement: z.string().optional(),
	name: z.string(),
	district: z.string(),
	street: z.string(),
});

type TRegisterAddressValidation = z.infer<typeof registerAddressValidation>;

export { type TRegisterAddressValidation, registerAddressValidation };
