"use server";
import { api } from "@/lib/api";
import type { TPaymentType } from "@/lib/checkout-validation";
import serviceSession from "@/services/service-session";

const PAYMENT_BRAIN_TREE_ID = 2;

interface PaymentResInterface {
	type: TPaymentType;
	data: OpenPixResponse;
}

const paymentService = async ({
	type,
	data,
}: Payment): Promise<PaymentResInterface> => {
	if (!data?.OrderId) throw new Error();

	switch (type) {
		case "pix":
			return {
				type,
				data: await checkoutPix({
					OrderId: data.OrderId,
					Coupon: data?.Coupon,
				}),
			};
		case "card":
			return { type, data: await checkoutCreditCard({ ...data }) };
		default:
			throw new Error("Algo inesperado aconteceu!");
	}
};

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

	return await api.post<Order, PaymentBrainTreeRequest>(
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

export { checkoutPix, checkoutCreditCard, paymentService };
