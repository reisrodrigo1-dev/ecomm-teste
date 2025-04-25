// arquivo: lib/api-client.ts
import { API_URL } from "@/env";
import serviceSession from "@/services/service-session";
import { getToken } from "@/services/service-token";

type AuthType = "session" | string | undefined;

const query = async <TResponse = unknown>(
	url: RequestInfo | URL,
	{
		auth,
		init,
	}: {
		auth?: AuthType;
		init?: RequestInit;
	},
): Promise<TResponse> => {
	let token: string | null = null;

	if (auth === "server") {
		token = await getToken();
		if (!token) throw new Error("API key token not found.");
	}

	if (auth) {
		token = auth;
		if (!token) throw new Error("User session token not found.");
	}

	const res = await fetch(`${API_URL}${url}`, {
		...init,
		headers: {
			"Content-Type": "application/json",
			...(token && { Authorization: `Bearer ${token}` }),
			...init?.headers,
		},
	});

	if (!res.ok) {
		const errorText = await res.text();
		throw new Error(`Request failed [${res.status}]: ${errorText}`);
	}

	if (!res.headers.get("content-type")) return undefined as TResponse;

	return await res.json();
};

const makeRequest =
	(method: RequestInit["method"]) =>
	<TResponse = unknown, TBody = Record<string, unknown>>(
		url: RequestInfo | URL,
		body?: TBody | null,
		auth?: AuthType,
	) =>
		query<TResponse>(url, {
			auth,
			init: {
				method,
				body: body && JSON.stringify(body),
			},
		});

export const api = {
	get: <TResponse = unknown>(url: RequestInfo | URL, auth?: AuthType) =>
		query<TResponse>(url, {
			auth,
			init: { method: "GET" },
		}),
	post: makeRequest("POST"),
	delete: makeRequest("DELETE"),
	put: makeRequest("PUT"),
	patch: makeRequest("PATCH"),
};
