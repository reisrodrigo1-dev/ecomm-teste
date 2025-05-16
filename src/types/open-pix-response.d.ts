interface OpenPixResponse {
	OrderId: number;
	PaymentLink?: string | null;
	QrCodeImage?: string | null;
	ExpiresDate?: string | null;
}
