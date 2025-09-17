"use server";

import { db } from "@/lib/utils";
import { verifyAccount } from "@/lib/utils.server";
import type { StripeValidation } from "@/lib/validation/stripe-validation";
import serviceSession from "@/services/service-session";

const insertStripe = async (data: StripeValidation) => {
	const session = await serviceSession();
	if (!session) throw new Error("Acesso não autorizado");

	try {
		await verifyAccount();
		return await db.stripe.create({
			data: { ...data, createdBy: session?.user.Email },
		});
	} catch (e) {
		throw new Error("Acesso não autorizado");
	}
};

export { insertStripe };
