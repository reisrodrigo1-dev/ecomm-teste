"use server";
import { env } from "@/env";
import serviceSession from "@/services/service-session";

const getOrderDetail = async (): Promise<OrderDetails[]> => {
	const session = await serviceSession();

	const res = await fetch(
		`${env.API_ECOMM_PREFIX}/BIPEStore/OrdersHistory?studentId=${session?.user.StudentId}`,
		{ headers: { Authorization: `Bearer ${session?.user.Token}` } },
	);

	return await res.json();
};

export { getOrderDetail };
