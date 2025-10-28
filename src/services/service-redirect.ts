"use server";

import { api } from "@/lib/api";
import { cache } from "react";

const getRedirect = cache(
	async () =>
		await api.get<Redirect[]>("/RedirectionUrl/ListRedirections", {
			cacheable: "force-cache",
			revalidate: 18000,
		}),
);

export { getRedirect };
