"use server";
import { env } from "@/env";
import serviceSession from "@/services/service-session";
import { cookies } from "next/headers";
import { cache } from "react";

const deleteCartItem = async ({
	orderId,
	sku,
}: { orderId: number; sku: string }) => {
	const session = await serviceSession();

	if (!session) return;

	await fetch(
		`${env.API_ECOMM_PREFIX}/BIPEStore/DeleteFromCart?OrderId=${orderId}&SKU=${sku}`,
		{
			method: "DELETE",
			headers: { Authorization: `Bearer ${session?.user?.Token}` },
		},
	);
};

const addCartItemService = async (
	item: CartProductRequest,
): Promise<Order | undefined> => {
	const session = await serviceSession();

	const res = await fetch(`${env.API_ECOMM_PREFIX}/BIPEStore/AddToCart`, {
		method: "POST",
		headers: {
			Authorization: `Bearer ${session?.user?.Token}`,
			"Content-Type": "application/json",
		},
		body: JSON.stringify({
			CustomerId: session?.user.CustomerId,
			Children: [item],
		}),
	});

	const data: Order = await res.json();

	// Set cookies for middleware
	(await cookies()).set("order-id", data.OrderId.toString());

	return data;
};

const fetchCartItems = cache(async (): Promise<Order | undefined> => {
	const session = await serviceSession();

	if (!session) return;

	const res = await fetch(
		`${env.API_ECOMM_PREFIX}/BIPEStore/GetLatestOrderEcommerce?CustomerId=${session?.user?.CustomerId}`,
		{
			headers: { Authorization: `Bearer ${session?.user?.Token}` },
		},
	);

	if (!res.ok) return;

	const data: Order = await res.json();

	// Set cookies for middleware
	(await cookies()).set("order-id", data.OrderId.toString());

	return data;
});

const getInstallments = async ({
	orderId,
	coupon,
}: { orderId: number; coupon: string }) => {
	const session = await serviceSession();

	const addressId = session?.user.StudentAddress.find(
		(item) => item.MainAddress,
	)?.StudentAddressId;

	const res = await fetch(
		`${env.API_ECOMM_PREFIX}/BIPEStore/ListInstallments?OrderId=${orderId}&Coupon=${coupon}&PaymentOperatorId=9&PaymentMethodId=2&StudentAddressId=${addressId}`,
		{ headers: { Authorization: `Bearer ${session?.user?.Token}` } },
	);

	return await res.json();
};

export { getInstallments, deleteCartItem, fetchCartItems, addCartItemService };
