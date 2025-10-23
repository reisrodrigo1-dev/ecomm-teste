import { z } from "zod";

const DateOfBirth = z.string().refine(
	(date) => {
		const [day, month, year] = date.split("/").map(Number);
		const dateObj = new Date(year, month - 1, day);
		return (
			dateObj.getDate() === day &&
			dateObj.getMonth() === month - 1 &&
			dateObj.getFullYear() === year
		);
	},
	{ message: "Data inválida" },
);

const MainPhone = z
	.string()
	.min(1, { message: "Telefone é obrigatório" })
	.regex(/^\(\d{2}\) \d{4,5}-\d{4}$/, {
		message: "Telefone inválido",
	})
	.refine(
		(phone) => {
			const numbers = phone.replace(/\D/g, "");
			return numbers.length === 10 || numbers.length === 11;
		},
		{ message: "Telefone deve ter 10 ou 11 dígitos" },
	);

const CPF = z
	.string()
	.min(1, { message: "CPF é obrigatório" })
	.regex(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/, {
		message: "CPF deve estar no formato 123.456.789-01",
	});

const loginSchema = z.object({
	email: z.email({ message: "Insira um email válido" }),
	password: z.string().nonempty(),
});

const passwordValidation = new RegExp(
	/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
);

const registerSchema = z
	.object({
		DateOfBirth,
		MainPhone,
		CPF,
		Email: z
			.string()
			.trim()
			.pipe(z.email({ error: "O email é obrigatório" }).toLowerCase()),
		FullName: z.string().nonempty({ error: "O nome é obrigatório" }),
		Password: z
			.string()
			.min(8, { message: "A senha precisa de no minimo 8 caracteres" })
			.regex(passwordValidation, {
				error:
					"A senha precisa de um caracter especial, uma letra maiuscula e um número.",
			}),
		RePassword: z.string(),
	})
	.refine((data) => data.Password === data.RePassword, {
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
