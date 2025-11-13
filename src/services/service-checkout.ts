"use server";
import { auth } from "@/auth";
import { API_URL } from "@/env";
import { getAddressId } from "@/services/service-address";

const PAYMENT_BRAIN_TREE_ID = 2;

interface IPaymentResponse {
	error?: string | null;
	data?: OpenPixResponse | null;
}

const paymentService = async ({
	type,
	data,
}: Payment): Promise<IPaymentResponse> => {
	if (!data?.OrderId) return { error: "A OrderId não existe", data: null };

	switch (type) {
		case "free":
			return await checkoutFree({ OrderId: data.OrderId });
		case "pix":
			return await checkoutPix({
				OrderId: data.OrderId,
				Coupon: data?.couponName,
			});
		case "card":
			return await checkoutCreditCard({ ...data });

		default:
			return { error: "Erro desconhecido", data: null };
	}
};

const checkoutFree = async ({ OrderId }: { OrderId: number | null }) => {
	const session = await auth();

	const res = await fetch(`${API_URL}/BIPEStore/ProcessPaymentFree`, {
		method: "POST",
		headers: {
			Authorization: `Bearer ${session?.user.Token}`,
			"Content-Type": "application/json",
		},
		body: JSON.stringify({ OrderId }),
	});

	return {
		error: !res.ok ? `[${res.status}]: ${await res.text()}` : null,
		data: res.ok ? await res.json() : null,
	};
};

const checkoutPix = async (paymentRequest: PaymentPixRequest) => {
	const addressId = await getAddressId();
	const session = await auth();

	if (!paymentRequest.OrderId)
		return { error: "A OrderId não existe", data: null };

	const payload = JSON.stringify({
		...paymentRequest,
		BillingAddressId: addressId ?? 0,
		ShippingAddressId: addressId ?? 0,
		OrderShippingPackage: [],
	});

	const res = await fetch(`${API_URL}/BIPEStore/ProcessPaymentPix`, {
		method: "POST",
		headers: {
			Authorization: `Bearer ${session?.user.Token}`,
			"Content-Type": "application/json",
		},
		body: payload,
	});

	return {
		error: !res.ok ? `[${res.status}]: ${await res.text()}` : null,
		data: res.ok ? await res.json() : null,
	};
};

const checkoutCreditCard = async (data: PaymentCardRequest) => {
	const { OrderId, AddressId, Card, couponName } = data;
	const session = await auth();

	const res = await fetch(`${API_URL}/BIPEStore/ProcessPaymentBrainTree`, {
		method: "POST",
		headers: {
			Authorization: `Bearer ${session?.user.Token}`,
			"Content-Type": "application/json",
		},
		body: JSON.stringify({
			OrderId,
			BillingAddressId: Number(AddressId),
			Card: {
				...Card,
				ExpMonth: Card?.expireDate.substring(0, 2),
				ExpYear: `20${Card?.expireDate.substring(3, 5)}`,
				PaymentMethodId: PAYMENT_BRAIN_TREE_ID,
			},
			Coupon: couponName,
			OrderShippingPackage: [],
			ShippingAddressId: Number(AddressId),
		}),
	});

	return {
		error: !res.ok ? `[${res.status}]: ${await res.text()}` : null,
		data: res.ok ? await res.json() : null,
	};
};

export { checkoutPix, checkoutCreditCard, paymentService, checkoutFree };
