import { z } from "zod";

const envSchema = z.object({
	API_ECOMM_PREFIX: z
		.string()
		.default("http://apiecommercehml.meucurso.com.br"),
	AUTH_SECRET: z.string().default("secret"),
	NEXTAUTH_URL: z.string().default("http://localhost:3000"),
});

const _env = envSchema.safeParse(process.env);

if (!_env.success) {
	console.error("invalid environment variables", _env.error.format());
	throw new Error("invalid environment variables");
}

export const env = _env.data;
