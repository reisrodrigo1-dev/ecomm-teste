interface PaymentBrainTreeRequest {
	OrderId: number;
	couponName?: string | null;
	BillingAddressId?: number;
	Card: Card;
	ShippingAddressId?: number;
	OrderShippingPackage?: OrderShippingPackageRequest[] | null;
	BipeStoreCartCoupon?: BIPEStoreCartCoupon | null;
}
