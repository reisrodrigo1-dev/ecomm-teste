interface PaymentPixRequest {
	BillingAddressId?: number;
	ShippingAddressId?: number;
	OrderId?: number | null;
	Coupon?: string;
	OrderShippingPackage?: any[];
}
