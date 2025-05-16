interface PaymentPixRequest {
	BillingAddressId?: number;
	ShippingAddressId?: number;
	OrderId: number;
	Coupon?: string | null;
	OrderShippingPackage?: any[];
}
