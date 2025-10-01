"use server";

import { api } from "@/lib/api";
import type { RegisterSchemaType } from "@/lib/form-validation";

interface Data extends RegisterSchemaType {
	token: string;
}

const signUp = async (credentials: Data) =>
	await api.post("/student/Create", credentials, "server");

export { signUp };
