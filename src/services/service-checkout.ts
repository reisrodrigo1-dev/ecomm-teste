"use server";
import { api } from "@/lib/api";
import { getAddressId } from "@/services/service-address";

const PAYMENT_BRAIN_TREE_ID = 2;

interface PaymentResInterface {
	type: PaymentType;
	data: OpenPixResponse;
}

const paymentService = async ({
	type,
	data,
}: Payment): Promise<PaymentResInterface> => {
	if (!data?.OrderId) throw new Error("A OrderId não existe");

	switch (type) {
		case "pix":
			return {
				type,
				data: await checkoutPix({
					OrderId: data.OrderId,
					Coupon: data?.couponName,
				}),
			};
		case "card":
			return { type, data: await checkoutCreditCard({ ...data }) };
		default:
			throw new Error("Algo inesperado aconteceu!");
	}
};

const checkoutFree = async ({
	OrderId,
}: { OrderId: number | null }): Promise<OpenPixResponse> => {
	return await api.post(
		"/BIPEStore/ProcessPaymentFree",
		{ OrderId },
		"session",
	);
};

const checkoutPix = async (
	paymentRequest: PaymentPixRequest,
): Promise<OpenPixResponse> => {
	const addressId = await getAddressId();
	if (!paymentRequest.OrderId) throw new Error("A OrderId não existe");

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
	const { AddressId, Card, couponName, OrderId } = data;

	if (!Card) throw new Error("O cartão não foi inserido.");
	if (!OrderId) throw new Error("A OrderId não existe.");

	return await api.post<Order, PaymentBrainTreeRequest>(
		"/BIPEStore/ProcessPaymentBrainTree",
		{
			OrderId,
			BillingAddressId: Number(AddressId),
			Card: {
				...Card,
				ExpMonth: Card.expireDate.substring(0, 2),
				ExpYear: `20${Card.expireDate.substring(3, 5)}`,
				PaymentMethodId: PAYMENT_BRAIN_TREE_ID,
			},
			Coupon: couponName,
			OrderShippingPackage: [],
			ShippingAddressId: Number(AddressId),
		},
	);
};

export { checkoutPix, checkoutCreditCard, paymentService, checkoutFree };
