"use server";
import { signIn, signOut } from "../auth";
import { api } from "@/lib/api";
import { fetchCartItems } from "@/services/service-cart";
import type { User } from "next-auth";
import { getToken } from "next-auth/jwt";

interface APISignInSchema {
	email: string;
	password: string;
}

const signInService = async (data: APISignInSchema) =>
	await api.post<APISignInSchema, User>("/api/studentlogin", data);

const login = async (value: APISignInSchema) =>
	await signIn("credentials", {
		email: value.email,
		password: value.password,
		redirect: false,
	});

const logout = async () => await signOut();

export { signInService, login, logout };
