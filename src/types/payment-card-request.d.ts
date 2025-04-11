interface PaymentCardRequest {
	Card: {
		expireDate: string;
	} & Pick<
		PaymentBrainTreeRequest["Card"],
		"CPF" | "CVV" | "HolderName" | "Number" | "qtyInstallment"
	>;
	AddressId: string | number;
	OrderId?: number | null;
	Coupon?: string | null;
}
