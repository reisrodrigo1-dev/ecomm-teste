"use server";
import { RegisterError } from "@/errors/register-error";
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
		if (e instanceof Error) {
			let errorCode: RegisterErrors | null = null;

			switch (true) {
				case e.message.includes("Invalid CPF"):
					errorCode = "INVALID_CPF";
					break;
				case e.message.includes("This user is already"):
					errorCode = "SAME_USER";
					break;
				case e.message.includes("CPF já foi usado"):
					errorCode = "SAME_CPF";
					break;
				case e.message.includes("email já está em uso"):
					errorCode = "SAME_EMAIL";
					break;
				default:
					errorCode = "DEFAULT";
			}
			return {
				success: false,
				error: new RegisterError(errorCode).message,
				data: null,
			};
		}
		return {
			success: false,
			error: new RegisterError("DEFAULT").message,
			data: null,
		};
	}
};

export { signUp };
