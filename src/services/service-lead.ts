"use server";

import { API_URL } from "@/env/server";
import serviceSession from "./service-session";

const captureLeadService = async ({ SKU }: { SKU: string }) => {
	const session = await serviceSession();

	if (!session) return;

	await fetch(`${API_URL}/LeadCapture`, {
		method: "POST",
		headers: { Authorization: `Bearer ${session?.user?.Token}` },
		body: JSON.stringify({
			StudentId: session?.user?.StudentId,
			SKU,
		}),
	});
};

export { captureLeadService };
