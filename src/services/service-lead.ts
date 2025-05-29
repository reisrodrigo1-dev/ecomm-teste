"use server";
import { api } from "@/lib/api";
import serviceSession from "./service-session";

const captureLeadService = async ({ SKU }: { SKU: string }) => {
	const session = await serviceSession();

	if (!session) return;

	await api.post("/LeadCapture", { StudentId: session?.user?.StudentId, SKU });
};

export { captureLeadService };
