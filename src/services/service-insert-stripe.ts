"use server";

import db from "@/lib/prisma";
import { verifyAccount } from "@/lib/utils.server";
import type { StripeValidation } from "@/lib/validation/stripe-validation";
import serviceSession from "@/services/service-session";

const insertStripe = async (data: StripeValidation) => {
	const session = await serviceSession();
	if (!session) throw new Error("Acesso não autorizado");

	try {
		await verifyAccount();
		const teste = await db.stripe.create({
			data: {
				...data,
				image: `https://campanhas.meucurso.com.br/tripa/${data.image}`,
				createdBy: session?.user.Email,
			},
		});

		console.log(teste);
	} catch (e) {
		console.log(e)
		throw new Error("Acesso não autorizado");
	}
};

export { insertStripe };
