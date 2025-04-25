"use server";
import { API_URL } from "@/env";
import { api } from "@/lib/api";
import serviceSession from "@/services/service-session";
import { cookies } from "next/headers";
import { cache } from "react";

const deleteCartItem = async ({
	orderId,
	sku,
}: { orderId: number; sku: string }) => {
	const session = await serviceSession();

	if (!session) throw new Error("Unauthorizedyy");

	await api.delete(
		`/BIPEStore/DeleteFromCart?OrderId=${orderId}&SKU=${sku}`, // TODO Objeto não está sendo deletado OrderId - 39271, SKU - COMBOGABDET43
		null,
		session.user.Token,
	);
};

const addCartItemService = async (
	item: CartProductRequest,
): Promise<Order | undefined> => {
	const session = await serviceSession();

	return await api.post(
		"/BIPEStore/AddToCart",
		{
			CustomerId: session?.user.CustomerId,
			Children: [item],
		},
		session?.user.Token,
	);
};

const fetchCartItems = cache(async (): Promise<Order | undefined> => {
	const session = await serviceSession();
	const cookiesStore = await cookies();
	if (!session) return;

	const res = await api.get<Order>(
		`/BIPEStore/GetLatestOrderEcommerce?CustomerId=${session.user.CustomerId}`,
		session.user.Token,
	);

	if (res.OrderId)
		cookiesStore.set({ name: "order-id", value: res.OrderId.toString() });

	return res;
});

const getInstallments = async ({
	orderId,
	coupon,
}: { orderId: number; coupon: string }) => {
	const session = await serviceSession();

	if (!session) throw new Error("Unauthorized");

	const addressId = session?.user.StudentAddress.find(
		(item) => item.MainAddress,
	)?.StudentAddressId;

	return await api.get<InstallmentFetch[]>(
		`/BIPEStore/ListInstallments?OrderId=${orderId}&Coupon=${coupon}&PaymentOperatorId=9&PaymentMethodId=2&StudentAddressId=${addressId}`,
		session.user.Token,
	);
};

export { getInstallments, deleteCartItem, fetchCartItems, addCartItemService };
