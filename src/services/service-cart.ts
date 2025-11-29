"use server";
import { API_URL } from "@/env";
import { api } from "@/lib/api";
import { getAddress } from "@/services/service-address";
import { logout } from "@/services/service-auth";
import serviceSession from "@/services/service-session";
import { cookies } from "next/headers";

const deleteCartItem = async ({
	orderId,
	sku,
}: {
	orderId: number;
	sku: string;
}) =>
	await api.delete(`/BIPEStore/DeleteFromCart?OrderId=${orderId}&SKU=${sku}`);

const addCartItemService = async (item: CartProductRequest) => {
	const session = await serviceSession();

	if (!session) {
		throw new Error("Sessão expirada. Por favor, faça login novamente.");
	}

	const res = await fetch(`${API_URL}/BIPEStore/AddToCart`, {
		method: "POST",
		body: JSON.stringify({
			CustomerId: session.user.CustomerId,
			Children: [item],
		}),
		headers: {
			Authorization: `Bearer ${session.user.Token}`,
			"Content-Type": "application/json",
		},
	});

	if (!res.ok) {
		let message: string;
		switch (res.status) {
			case 401:
				message =
					"[401]: Erro ao autenticar a sessão. Por favor, faça login novamente.";
				await logout();
				break;
			default:
				message = await res.text();
				break;
		}

		return {
			ok: false,
			message: `[${res.status}]: ${message}`,
			data: null,
		};
	}

	return { ok: true, message: null, data: await res.json() };
};

const fetchCartItems = async (): Promise<Order | undefined> => {
	const session = await serviceSession();
	const cookiesStore = await cookies();
	if (!session) return;

	try {
		const res = await api.get<Order>(
			`/BIPEStore/GetLatestOrderEcommerce?CustomerId=${session.user.CustomerId}`,
			{ auth: "session", cacheable: "no-cache" },
		);

		if (res.OrderId)
			cookiesStore.set({ name: "order-id", value: res.OrderId.toString() });
		return res;
	} catch (e) {
		console.error("Error fetching cart items:", e);
		return undefined;
	}
};

const getInstallments = async ({
	orderId,
	coupon,
}: {
	orderId: number;
	coupon: string;
}) => {
	const session = await serviceSession();
	if (!session)
		return { ok: false, message: "Faça login novamente.", data: null };

	try {
		const address = await getAddress();
		const addressId = address.find(
			(item) => item.StudentAddressId,
		)?.StudentAddressId;

		const data = await fetch(
			`${API_URL}/BIPEStore/ListInstallments?OrderId=${orderId}&Coupon=${coupon}&PaymentOperatorId=9&PaymentMethodId=2&StudentAddressId=${addressId}`,
			{
				headers: {
					Authorization: `Bearer ${session.user.Token}`,
					"Content-Type": "application/json",
				},
			},
		);

		if (!data.ok) throw new Error(await data.text());

		return { ok: true, message: null, data: await data.json() };
	} catch (e) {
		if (e instanceof Error)
			return { ok: false, message: e.message, data: null };

		return { ok: false, message: "Erro desconhecido", data: null };
	}
};

export { getInstallments, deleteCartItem, fetchCartItems, addCartItemService };
