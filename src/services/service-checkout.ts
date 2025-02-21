import { env } from "@/env";
import serviceSession from "@/services/service-session";

const checkoutPix = async (paymentRequest: PaymentPixRequest) => {
	const session = await serviceSession();

	const res = await fetch(
		`${env.API_ECOMM_PREFIX}/BIPEStore/ProcessPaymentPix`,
		{
			method: "POST",
			body: JSON.stringify({ paymentRequest }),
			headers: { Authorization: `Bearer ${session?.user.Token}` },
		},
	);
};

export { checkoutPix };
