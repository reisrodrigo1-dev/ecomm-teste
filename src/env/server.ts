import { z } from "zod";

const envSchema = z.object({
	PORT: z.coerce.number().default(3000),
	API_ECOMM_PREFIX: z.string().url().nonempty(),
	AUTH_SECRET: z.string().nonempty(),
});

export const { API_ECOMM_PREFIX: API_URL, AUTH_SECRET } = envSchema.parse({
	API_ECOMM_PREFIX: process.env.API_ECOMM_PREFIX,
	AUTH_SECRET: process.env.AUTH_SECRET,
});
