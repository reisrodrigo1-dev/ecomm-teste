"use server";
import { API_URL } from "@/env";
import { signIn, signOut } from "../auth";

interface APISignInSchema {
	email: string;
	password: string;
}

// DO NOT CHANGE FETCH API TO WRAPPER API.POST, IT WILL BREAK
const signInService = async (data: APISignInSchema) => {
	const res = await fetch(`${API_URL}/api/studentlogin`, {
		method: "POST",
		body: JSON.stringify(data),
		headers: {
			"Content-Type": "application/json",
		},
	});

	if (!res.ok)
		throw new Error(`A autenticação falhou: ${res.status} ${res.statusText}`);

	return await res.json();
};

const login = async (value: APISignInSchema) =>
	await signIn("credentials", {
		email: value.email,
		password: value.password,
		redirect: false,
	});

const logout = async () => {
	await signOut({ redirectTo: "https://meucurso.com.br", redirect: true });
};

export { signInService, login, logout };
