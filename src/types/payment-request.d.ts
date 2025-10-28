interface PaymentPixRequest {
	BillingAddressId?: number | null;
	ShippingAddressId?: number | null;
	OrderId: number;
	Coupon?: string | null;
	OrderShippingPackage?: any[];
}
