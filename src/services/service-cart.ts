"use server";
import { env } from "@/env";
import serviceSession from "@/services/service-session";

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

const addCartItems = async (items: CartProductRequest[]): Promise<Order | undefined> => {
	const session = await serviceSession();

	if (!session) return;

	const res = await fetch(`${env.API_ECOMM_PREFIX}/BIPEStore/AddToCart`, {
		method: "POST",
		headers: {
			Authorization: `Bearer ${session?.user?.Token}`,
			"Content-Type": "application/json",
		},
		body: JSON.stringify({
			CustomerId: session?.user.CustomerId,
			Children: items,
		}),
	});

	const data = await res.json()

	return data
};

const fetchCartItems = async (): Promise<Order> => {
	const session = await serviceSession();

	const res = await fetch(
		`${env.API_ECOMM_PREFIX}/BIPEStore/GetLatestOrder?CustomerId=${session?.user?.CustomerId}`,
		{
			headers: { Authorization: `Bearer ${session?.user?.Token}` },
		},
	);


	const data: Order = await res.json();

	const processedData = data.Items.map((item) => {
		item.Name = item.ProductName;
		item.SpecialPrice = item.Price;

		if (item.OrderItemProductLevelId === 1) {
			const matchingItem = data.Items.find(
				(otherItem) => otherItem.ParentOrderItemId === item.OrderItemId,
			);

			if (matchingItem) {
				switch (matchingItem.ProductGroupId) {
					case 2:
						item.Price += matchingItem.Price;
						break;
					case 3:
						item.Price = matchingItem.Price;
						break;
				}
			}
		}

		return item;
	});

	const processedOrder = { ...data, Items: [...processedData] };

	return processedOrder;
};

export { deleteCartItem, fetchCartItems, addCartItems };
