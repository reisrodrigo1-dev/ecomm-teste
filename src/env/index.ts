import { z } from "zod";

const envSchema = z.object({
	API_ECOMM_PREFIX: z
		.string()
		.default("https://apiecommercehml.meucurso.com.br"),
	AUTH_SECRET: z.string().default("secret"),
	MY_TOKEN: z
		.string()
		.default(
			"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlxdWVfbmFtZSI6IkFQSUVjb21tZXJjZSIsIkFwaUNsaWVudElkIjoiNCIsInJvbGUiOiJBZG1pbiIsIm5iZiI6MTcyNzIwNjU5NywiZXhwIjoxNzI3ODExMzk3LCJpYXQiOjE3MjcyMDY1OTcsImlzcyI6Imh0dHA6Ly9hcGllY29tbWVyY2UubWV1Y3Vyc28uY29tLmJyIiwiYXVkIjoiaHR0cDovL2FwaWVjb21tZXJjZS5tZXVjdXJzby5jb20uYnIifQ.z6zuecLCCcr5a7KIl7AXHGy81J4OSefIE_9bW08baCg",
		),
	NEXTAUTH_URL: z.string().default("http://localhost:3000"),
});

const _env = envSchema.safeParse(process.env);

if (!_env.success) {
	console.error("invalid environment variables", _env.error.format());
	throw new Error("invalid environment variables");
}

export const env = _env.data;
