"use client";

import { z } from "zod";

const envSchema = z.object({
	NEXT_PUBLIC_NEXTAUTH_URL: z.string().nonempty(),
	NEXT_PUBLIC_CAPTCHA_KEY: z.string().nonempty(),
});

export const {
	NEXT_PUBLIC_CAPTCHA_KEY: CAPTCHA_KEY,
	NEXT_PUBLIC_NEXTAUTH_URL: NEXT_AUTH_URL,
} = envSchema.parse({
	NEXT_PUBLIC_NEXTAUTH_URL: process.env.NEXT_PUBLIC_NEXTAUTH_URL,
	NEXT_PUBLIC_CAPTCHA_KEY: process.env.NEXT_PUBLIC_CAPTCHA_KEY,
});
