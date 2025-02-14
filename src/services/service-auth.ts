"use server";
import { env } from "@/env";
import { signIn, signOut } from "../auth";

interface APISignInSchema {
	email: string;
	password: string;
}

const signInService = async ({ email, password }: APISignInSchema) => {
	const res = await fetch(`${env.API_ECOMM_PREFIX}/api/studentlogin`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify({ email, password }),
	});

	if (!res.ok) throw new Error("Email e/ou senha invalidos!");

	return await res.json();
};

const login = async (value: APISignInSchema) =>
	await signIn("credentials", {
		email: value.email,
		password: value.password,
		redirect: false,
	});

const logout = async () => await signOut();

export { signInService, login, logout };
