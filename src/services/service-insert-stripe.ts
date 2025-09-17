"use server";

import { auth } from "@/auth";
import { db } from "@/lib/utils";
import { verifyAccount } from "@/lib/utils.server";
import type { StripeValidation } from "@/lib/validation/stripe-validation";

const insertStripe = async (data: StripeValidation) => {
	const session = await auth();

	await verifyAccount();
	if (!session?.user) throw new Error("Não logado.");


	return await db.stripe.create({
		data: {
			createdBy: session.user.Name,
			...data,
		},
	});

};

export { insertStripe };
