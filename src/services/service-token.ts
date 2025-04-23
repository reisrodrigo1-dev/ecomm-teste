"use server";
import { API_URL } from "@/env";
import { cache } from "react";

const getToken = cache(async () => {
	const res = await fetch(`${API_URL}/api/login`, {
		method: "POST",
		body: JSON.stringify({
			Email: "lucas.martins@meucurso.com.br",
			Password: "M3ucUrc0@5yEAp1",
		}),
		headers: {
			"Content-Type": "application/json",
		},
	});

	const data = await res.json();
	return data.Token as string;
});

export { getToken };
