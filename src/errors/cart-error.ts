type Errors = "DUPLICATED" | "UNAUTHORIZED";

const errorMessages: Record<Errors, string> = {
	DUPLICATED: "Produto já está no carrinho",
	UNAUTHORIZED: "Faça login para adicionar ao carrinho",
};

export class CartError extends Error {
	public readonly errorCode: Errors;

	constructor(errorCode: Errors) {
		super(errorMessages[errorCode]); // mensagem definida aqui
		this.name = "CartError"; // nome da classe
		this.errorCode = errorCode;
		Object.setPrototypeOf(this, new.target.prototype); // boa prática para herança de Error
	}
}
