interface PaymentPixRequest {
	BillingAddressId?: number;
	ShippingAddressId?: number;
	OrderId: number;
	couponName?: string | null;
	OrderShippingPackage?: any[];
}
