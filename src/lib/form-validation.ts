import { z } from "zod";

const passwordValidation = new RegExp(
	/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
);

const loginSchema = z.object({
	email: z.string().email({ message: "Insira um email válido" }),
	password: z.string().nonempty(),
});

const registerSchema = z
	.object({
		email: z.string().email({ message: "Insira um email válido" }),
		name: z.string(),
		dateOfBirth: z.string(),
		phone: z.string(),
		document: z.string(),
		password: z
			.string()
			.min(8, { message: "A senha precisa de no minimo 8 caracteres" })
			.regex(passwordValidation),
		confirmPassword: z.string(),
	})
	.refine((data) => data.password === data.confirmPassword, {
		message: "As senhas não batem",
		path: ["confirmPassword"],
	});

type RegisterSchemaType = z.infer<typeof registerSchema>;
type LoginSchemaType = z.infer<typeof loginSchema>;

export {
	registerSchema,
	loginSchema,
	type RegisterSchemaType,
	type LoginSchemaType,
};
