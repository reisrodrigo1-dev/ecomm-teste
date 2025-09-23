"use server";
import { api } from "@/lib/api";
import { getAddress } from "@/services/service-address";
import serviceSession from "@/services/service-session";
import { cookies } from "next/headers";

const deleteCartItem = async ({
	orderId,
	sku,
}: {
	orderId: number;
	sku: string;
}) => {
	const session = await serviceSession();

	if (!session) throw new Error("Unauthorized");

	await api.delete(`/BIPEStore/DeleteFromCart?OrderId=${orderId}&SKU=${sku}`);
};

const addCartItemService = async (item: CartProductRequest) => {
	const session = await serviceSession();

	try {
		return await api.post<Order>("/BIPEStore/AddToCart", {
			CustomerId: session?.user.CustomerId,
			Children: [item],
		});
	} catch (e) {
		console.error(e);
	}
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
	} catch (e) {}
};

const getInstallments = async ({
	orderId,
	coupon,
}: {
	orderId: number;
	coupon: string;
}) => {
	const address = await getAddress();
	const addressId = address.find((item) => item.MainAddress)?.StudentAddressId;

	return await api.get<InstallmentFetch[]>(
		`/BIPEStore/ListInstallments?OrderId=${orderId}&Coupon=${coupon}&PaymentOperatorId=9&PaymentMethodId=2&StudentAddressId=${addressId}`,
		{ auth: "session" },
	);
};

export { getInstallments, deleteCartItem, fetchCartItems, addCartItemService };
