import { z } from "zod";

const registerAddressValidation = z.object({
	postalCode: z
		.string()
		.nonempty({ message: "O CEP não pode ser nulo." })
		.length(9),
	isMainAddress: z.boolean().default(false),
	state: z.string().nonempty({ message: "" }),
	city: z.string().nonempty({ message: "" }),
	number: z
		.string()
		.nonempty({ message: "O número não pode ser nulo." })
		.min(1),
	complement: z.string().optional(),
	name: z
		.string()
		.nonempty({ message: "O nome não pode ser nulo" })
		.min(3, { message: "O nome não pode ser menor que 2 letras" }),
	district: z
		.string()
		.nonempty({ message: "O bairro não pode ser nulo." })
		.min(1),
	street: z
		.string()
		.nonempty({ message: "O logradouro não pode ser nulo." })
		.min(1),
});

type TRegisterAddressValidation = z.infer<typeof registerAddressValidation>;

export { type TRegisterAddressValidation, registerAddressValidation };
