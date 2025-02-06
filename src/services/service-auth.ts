import { env } from "@/env";

interface APISignInSchema {
	email: string;
	password: string;
}

const signInService = async ({ email, password }: APISignInSchema) => {
	const res = await fetch(`${env.API_ECOMM_PREFIX}/api/studentlogin`, {
		method: "POST",
		body: new URLSearchParams({
			email,
			password,
		}),
	});

	return await res.json()
};

export { signInService };
