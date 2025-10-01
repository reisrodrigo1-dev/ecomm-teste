"use server";
import { api } from "@/lib/api";
import type { RegisterSchemaType } from "@/lib/form-validation";

interface Data extends RegisterSchemaType {
	Token: string;
}

const signUp = async (credentials: Data) => {
	try {
		const response = await api.post("/student/Create", credentials, "server");
		return { success: true, data: response };
	} catch (e) {
		if (e instanceof Error) return { success: false, error: e.message };
		return { success: false, error: "Erro desconhecido" };
	}
};

export { signUp };
