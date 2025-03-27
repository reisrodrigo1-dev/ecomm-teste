interface PaymentBrainTreeRequest {
	OrderId: number;
	Coupon?: string | null;
	BillingAddressId?: number;
	Card: Card;
	ShippingAddressId?: number;
	OrderShippingPackage?: OrderShippingPackageRequest[] | null;
	BipeStoreCartCoupon?: BIPEStoreCartCoupon | null;
}
