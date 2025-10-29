const errorMessages: Record<RegisterErrors, string> = {
	INVALID_CPF: "O CPF é inválido.",
	CAPTCHA: "O captcha fornecido é invalido, tente faze-lo novamente.",
	SAME_CPF: "O CPF já foi usado por uma conta anteriormente.",
	SAME_EMAIL: "Esse email já está em uso.",
	SAME_USER: "O usuário já foi cadastrado.",
	DEFAULT: "Ocorreu um erro ao se registrar, tente novamente mais tarde.",
};

export class RegisterError extends Error {
	public readonly errorCode: RegisterErrors;
	public readonly message: string;

	constructor(errorCode: RegisterErrors) {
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
