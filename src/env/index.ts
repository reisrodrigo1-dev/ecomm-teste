import { z } from "zod";

const envSchema = z.object({
	PORT: z.coerce.number().default(3000),
	API_ECOMM_PREFIX: z.string().default("https://apiecommerce.meucurso.com.br"),
	NEXT_PUBLIC_NEXTAUTH_URL: z.string().nonempty(),
	NEXT_PUBLIC_CAPTCHA_KEY: z.string().nonempty(),
});

export const {
	API_ECOMM_PREFIX: API_URL,
	NEXT_PUBLIC_CAPTCHA_KEY: CAPTCHA_KEY,
	NEXT_PUBLIC_NEXTAUTH_URL: NEXT_AUTH_URL,
} = envSchema.parse({
	API_ECOMM_PREFIX: process.env.API_ECOMM_PREFIX,
	NEXT_PUBLIC_NEXTAUTH_URL: process.env.NEXT_PUBLIC_NEXTAUTH_URL,
	NEXT_PUBLIC_CAPTCHA_KEY: process.env.NEXT_PUBLIC_CAPTCHA_KEY,
});
