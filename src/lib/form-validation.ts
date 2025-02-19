import { z } from "zod";

const passwordValidation = new RegExp(
	/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
);

const registerSchema = z
	.object({
		email: z.string().email({ message: "Insira um email válido" }),
		password: z
			.string()
			.min(8, { message: "A senha precisa de no minimo 8 caracteres" })
			.regex(passwordValidation),
		confirm: z.string(),
	})
	.refine((data) => data.password === data.confirm, {
		message: "As senhas não batem",
		path: ["confirm"],
	});

const loginSchema = z.object({
	email: z.string().email({ message: "Insira um email válido" }),
	password: z.string().nonempty(),
});

type RegisterSchemaType = z.infer<typeof registerSchema>;
type LoginSchemaType = z.infer<typeof loginSchema>;

export {
	registerSchema,
	loginSchema,
	type RegisterSchemaType,
	type LoginSchemaType,
};
