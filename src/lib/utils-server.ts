"use server";

import { redirect } from "next/navigation";

async function navigateClient(url: string) {
	redirect(url);
}

export { navigateClient };
