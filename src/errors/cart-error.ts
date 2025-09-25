type Errors = "DUPLICATED" | "UNAUTHORIZED" | "NOITEMTODELETE" | "NOORDERID";

const errorMessages: Record<Errors, string> = {
	DUPLICATED: "Produto já está no carrinho",
	UNAUTHORIZED: "Faça login para adicionar ao carrinho",
	NOITEMTODELETE: "Não foi possível deletar o item do carrinho",
	NOORDERID: "Não há uma OrderId",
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
