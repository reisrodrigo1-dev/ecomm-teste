"use server";
import { env } from "@/env";
import serviceSession from "@/services/service-session";
import { cache } from "react";

const getOrderDetail = cache(async (): Promise<OrderDetails[]> => {
	const session = await serviceSession();

	const res = await fetch(
		`${env.API_ECOMM_PREFIX}/BIPEStore/OrdersHistory?studentId=${session?.user.StudentId}`,
		{
			// cache: "force-cache",
			headers: { Authorization: `Bearer ${session?.user.Token}` },
			// next: { revalidate: 3600 }, // 1 hour
		},
	);

	return await res.json();
});

export { getOrderDetail };
