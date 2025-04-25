"use server";

import { API_URL } from "@/env";
import serviceSession from "./service-session";
import { api } from "@/lib/api";

const captureLeadService = async ({ SKU }: { SKU: string }) => {
	const session = await serviceSession();

	if (!session) return;

	await api.post("/LeadCapture", { StudentId: session?.user?.StudentId, SKU });
};

export { captureLeadService };
