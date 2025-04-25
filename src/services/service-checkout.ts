"use server";
import { api } from "@/lib/api";
import serviceSession from "@/services/service-session";

const PAYMENT_BRAIN_TREE_ID = 2;

const checkoutPix = async (
	paymentRequest: PaymentPixRequest,
): Promise<OpenPixResponse> => {
	const session = await serviceSession();
	const addressId = session?.user.StudentAddress.find(
		(item) => item.MainAddress,
	)?.StudentAddressId;

	if (!paymentRequest.OrderId) throw new Error();

	return await api.post<OpenPixResponse, PaymentPixRequest>(
		"/BIPEStore/ProcessPaymentPix",
		{
			...paymentRequest,
			BillingAddressId: addressId,
			ShippingAddressId: addressId,
			OrderShippingPackage: [],
		},
	);
};

const checkoutCreditCard = async (data: PaymentCardRequest) => {
	const { AddressId, Card, Coupon, OrderId } = data;

	if (!OrderId) throw new Error("A OrderId não existe.");

	return await api.post<unknown, PaymentBrainTreeRequest>(
		"/BIPEStore/ProcessPaymentBrainTree",
		{
			BillingAddressId: Number(AddressId),
			Card: {
				...Card,
				ExpMonth: Card.expireDate.substring(0, 2),
				ExpYear: `20${Card.expireDate.substring(3, 5)}`,
				PaymentMethodId: PAYMENT_BRAIN_TREE_ID,
			},
			Coupon,
			OrderId,
			OrderShippingPackage: [],
			ShippingAddressId: Number(AddressId),
		},
	);
};

export { checkoutPix, checkoutCreditCard };
