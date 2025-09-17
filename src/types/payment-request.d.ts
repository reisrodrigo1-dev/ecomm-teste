interface PaymentPixRequest {
	BillingAddressId?: number | null;
	ShippingAddressId?: number | null;
	OrderId: number;
	couponName?: string | null;
	OrderShippingPackage?: any[];
}
