"use server";
import { API_URL } from "@/env";
import { signIn, signOut } from "../auth";
import { api } from "@/lib/api";
import type { User } from "next-auth";

interface APISignInSchema {
	email: string;
	password: string;
}

const signInService = async ({ email, password }: APISignInSchema) => {
	// const res = await api.post<APISignInSchema, User>("/api/studentlogin", data);

	// return res;

	const res = await fetch(`${API_URL}/api/studentlogin`, {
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
