interface Card {
	Number: string;
	StudentId?: number;
	HolderName: string;
	qtyInstallment: string;
	CPF: string;
	CVV: string;
	Brand?: string | null;
	ExpMonth: string;
	ExpYear: string;
	PaymentMethodId?: number | null;
	StudentCredit?: null;
}
