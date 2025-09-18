"use server";

import db from "@/lib/prisma";
import { verifyAccount } from "@/lib/utils.server";
import type { StripeValidation } from "@/lib/validation/stripe-validation";

const insertStripe = async (data: StripeValidation) => {
	const session = await verifyAccount();
	if (!session.ok || !session.email) throw new Error("Acesso não autorizado");

	try {
		await db.stripe.create({
			data: {
				...data,
				image: `https://campanhas.meucurso.com.br/tripa/${data.image}`,
				createdBy: session.email,
			},
		});
	} catch (e) {
		if (e instanceof Error) throw new Error(e.message);
	}
};

export { insertStripe };
