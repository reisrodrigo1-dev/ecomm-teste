"use server";
import { API_URL } from "@/env";
import { getToken } from "@/lib/api";
import type { RegisterSchemaType } from "@/lib/form-validation";

interface Data extends RegisterSchemaType {
	Token: string;
}

const signUp = async (credentials: Data) => {
	const dataUS = credentials.DateOfBirth.replace(
		/(\d{2})-(\d{2})-(\d{4})/,
		"$2-$1-$3",
	);

	const res = await fetch(`${API_URL}/student/Create`, {
		body: JSON.stringify({ ...credentials, DateOfBirth: dataUS }),
		method: "POST",
		headers: {
			Authorization: `Bearer ${await getToken()}`,
			"Content-Type": "application/json",
		},
	});

	if (!res.ok)
		return { ok: res.ok, data: `[${res.status}]: ${await res.text()}` };

	return { ok: res.ok, data: null };
};

export { signUp };
