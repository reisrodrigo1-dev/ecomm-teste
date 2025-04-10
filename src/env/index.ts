import { z } from "zod";



const envSchema = z.object({
	API_ECOMM_PREFIX: z.string().nonempty(),
	AUTH_SECRET: z.string().nonempty(),
	NEXTAUTH_URL: z.string().nonempty(),
	CAPTCHA_KEY: z.string().nonempty()
});


export const env = envSchema.parse({
	API_ECOMM_PREFIX: process.env.API_ECOMM_PREFIX,
	AUTH_SECRET: process.env.AUTH_SECRET,
	NEXTAUTH_URL: process.env.NEXTAUTH_URL,
	CAPTCHA_KEY: process.env.CAPTCHA_KEY
});
