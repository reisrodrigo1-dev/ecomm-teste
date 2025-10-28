type Errors =
	| "DUPLICATED"
	| "UNAUTHORIZED"
	| "NO_ITEM_TODELETE"
	| "NO_ORDER_ID";

const errorMessages: Record<Errors, string> = {
	DUPLICATED: "Produto já está no carrinho",
	UNAUTHORIZED: "Faça login para adicionar ao carrinho",
	NO_ITEM_TODELETE: "Não foi possível deletar o item do carrinho",
	NO_ORDER_ID: "Não há uma OrderId",
};

export class CartError extends Error {
	public readonly errorCode: Errors;
	public readonly message: string;

	constructor(errorCode: Errors) {
		super(errorMessages[errorCode]);
		this.name = "CartError";
		this.errorCode = errorCode;
		this.message = errorMessages[errorCode];
		Object.setPrototypeOf(this, new.target.prototype);
	}

	handleSpecificError(handleLoginModalOpen?: () => void) {
		if (this.errorCode === "UNAUTHORIZED" && handleLoginModalOpen) {
			handleLoginModalOpen();
		}
	}

	logError() {
		console.error(`[CartError]: ${this.errorCode} - ${this.message}`);
	}
}
