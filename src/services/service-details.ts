"use server";
import { api } from "@/lib/api";
import serviceSession from "@/services/service-session";
import { cache } from "react";

const getUserDetails = cache(async () => {
	const session = await serviceSession();

	if (!session) {
		throw new Error("Sessão expirada. Por favor, faça login novamente.");
	}

	return await api.get<UserConfig>(
		`/Student/customerId?customerId=${session.user.CustomerId}`,
		{ auth: "session", cacheable: "force-cache", revalidate: 99999 },
	);
});

export { getUserDetails };
