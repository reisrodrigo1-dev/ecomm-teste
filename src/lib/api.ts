import { API_URL } from "@/env";
import serviceSession from "@/services/service-session";
import { cache } from "react";

type AuthType = "server" | "session" | undefined;
type CacheOptions = "force-cache" | "no-cache" | "default";

const getToken = cache(async () => {
	const res = await fetch(`${API_URL}/api/login`, {
		method: "POST",
		body: JSON.stringify({
			Email: "lucas.martins@meucurso.com.br",
			Password: "M3ucUrc0@5yEAp1",
		}),
		headers: {
			"Content-Type": "application/json",
		},
	});

	const data = await res.json();
	return data.Token as string;
});

const query = cache(
	async <TResponse = unknown>(
		url: RequestInfo | URL,
		option: {
			cacheable?: CacheOptions;
			auth?: AuthType;
			init?: RequestInit;
			revalidate: number | false;
		} = { cacheable: "default", revalidate: false },
	): Promise<TResponse> => {
		const isAnotherUrl = url.toString().startsWith("http");
		const malformedUrl = !isAnotherUrl && url.toString().charAt(0) !== "/";

		const useableUrl = isAnotherUrl ? url : `${API_URL}${url}`;

		if (malformedUrl) throw new Error("Malformed URL path");

		const { cacheable, init, auth, revalidate } = option;

		let token: string | null = null;

		switch (auth) {
			case "session": {
				const session = await serviceSession();
				if (!session)
					throw new Error("Sessão expirada. Por favor, faça login novamente.");
				token = session?.user.Token ?? null;
				break;
			}
			case "server":
				token = await getToken();
				break;

			default:
				token = await getToken();
				break;
		}

		const res = await fetch(useableUrl, {
			...init,
			headers: {
				"Content-Type": "application/json",
				...(token && { Authorization: `Bearer ${token}` }),
				...init?.headers,
			},
			cache: cacheable ?? "default",
			next: { revalidate },
		});

		if (!res.ok) {
			const errorText = await res.text();

			throw new Error(`Request failed [${res.status}]: ${errorText}`);
		}

		if (!res.headers.get("content-type")) return undefined as TResponse;

		return await res.json();
	},
);

const makeRequest =
	(method: RequestInit["method"]) =>
	<TResponse = unknown, TBody = Record<string, unknown>>(
		url: RequestInfo | URL,
		body?: TBody | null,
		auth: "session" | "server" = "session",
	) =>
		query<TResponse>(url, {
			init: {
				method,
				body: body && JSON.stringify(body),
			},
			cacheable: "default",
			revalidate: 2,
			auth,
		});

export const api = {
	get: <TResponse = unknown>(
		url: RequestInfo | URL,
		option: {
			cacheable?: CacheOptions;
			revalidate?: number | false;
			auth?: "server" | "session";
		} = {
			cacheable: "default",
			revalidate: false,
		},
	) =>
		query<TResponse>(url, {
			revalidate: option.revalidate ?? false,
			cacheable: option.cacheable ?? "default",
			auth: option.auth,
			init: { method: "GET" },
		}),
	post: makeRequest("POST"),
	delete: makeRequest("DELETE"),
	put: makeRequest("PUT"),
	patch: makeRequest("PATCH"),
};

export { getToken };
