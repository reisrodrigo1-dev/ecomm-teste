interface PaymentCardRequest {
	Card?:
		| ({
				expireDate: string;
		  } & Pick<
				PaymentBrainTreeRequest["Card"],
				"CPF" | "CVV" | "HolderName" | "Number" | "qtyInstallment"
		  >)
		| null;
	AddressId?: string | number | null;
	OrderId: number;
	couponName?: string | null;
}
