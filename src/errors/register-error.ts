type Errors = "SAME_CPF" | "SAME_EMAIL" | "INVALID_CPF" | "SAME_USER";

const errorMessages: Record<Errors, string> = {
	INVALID_CPF: "O CPF é inválido.",
	SAME_CPF: "O CPF já foi usado por uma conta anteriormente.",
	SAME_EMAIL: "Esse email já está em uso.",
	SAME_USER: "O usuário já foi cadastrado."
};

export class RegisterError extends Error {
	public readonly errorCode: Errors;
	public readonly message: string;

	constructor(errorCode: Errors) {
		super(errorMessages[errorCode]);
		this.name = "RegisterError";
		this.errorCode = errorCode;
		this.message = errorMessages[errorCode];
		Object.setPrototypeOf(this, new.target.prototype);
	}

	logError() {
		console.error(`[RegisterError]: ${this.errorCode} - ${this.message}`);
	}
}
