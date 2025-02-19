import { env } from "@/env";
import serviceSession from "@/services/service-session";
import { cache } from "react";

const getDetails = cache(async (): Promise<UserConfig> => {
	const session = await serviceSession();

	const res = await fetch(
		`${env.API_ECOMM_PREFIX}/Student/customerId?customerId=${session?.user.CustomerId}`,
		{
			headers: {
				Authorization: `Bearer ${session?.user?.Token}`,
			},
		},
	);

	if (!res.ok) throw new Error("Algo deu errado");

	return await res.json();
});

export { getDetails };
