"use server";

import { API_URL } from "@/env";
import serviceSession from "@/services/service-session";
import { getToken } from "@/services/service-token";
import { redirect } from "next/navigation";

async function navigateClient(url: string) {
	redirect(url);
}

export { navigateClient };
