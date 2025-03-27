"use server";
import { env } from "@/env";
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

	const payload: PaymentPixRequest = {
		...paymentRequest,
		BillingAddressId: addressId,
		ShippingAddressId: addressId,
		OrderShippingPackage: [],
	};

	const res = await fetch(
		`${env.API_ECOMM_PREFIX}/BIPEStore/ProcessPaymentPix`,
		{
			method: "POST",
			body: JSON.stringify(payload),
			headers: {
				Authorization: `Bearer ${session?.user?.Token}`,
				"Content-Type": "application/json",
			},
		},
	);

	return await res.json();
};

const checkoutCreditCard = async (data: PaymentCardRequest) => {
	const session = await serviceSession();
	if (!session) throw new Error();

	const { AddressId, Card, Coupon, OrderId } = data;

	if (!OrderId) throw new Error();

	const payload: PaymentBrainTreeRequest = {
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
	};


	const res = await fetch(
		`${env.API_ECOMM_PREFIX}/BIPEStore/ProcessPaymentBrainTree`,
		{
			method: "POST",
			body: JSON.stringify(payload),
			headers: {
				Authorization: `Bearer ${session?.user?.Token}`,
				"Content-Type": "application/json",
			},
		},
	);

	if (!res.ok) throw Error(await res.text());

	return res.json();
};

export { checkoutPix, checkoutCreditCard };
