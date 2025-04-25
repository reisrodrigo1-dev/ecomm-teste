"use server";
import { API_URL } from "@/env";
import { api } from "@/lib/api";
import serviceSession from "@/services/service-session";
import { cache } from "react";

const getUserDetails = cache(async () => {
	const session = await serviceSession();

	return await api.get<UserConfig>(
		`/Student/customerId?customerId=${session?.user.CustomerId}`,
		{ auth: "session", cacheable: true, revalidate: 99999 },
	);
});

export { getUserDetails };
