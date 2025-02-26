"use server";
import { env } from "@/env";
import serviceSession from "@/services/service-session";

const checkoutPix = async (
	paymentRequest: PaymentPixRequest,
): Promise<OpenPixResponse> => {
	const session = await serviceSession();
	const addressId = session?.user.StudentAddress.find(
		(item) => item.MainAddress,
	)?.StudentAddressId;

	const payload: PaymentPixRequest = {
		...paymentRequest,
		BillingAddressId: addressId,
		ShippingAddressId: addressId,
		OrderShippingPackage: [],
	};

	const res = await fetch(
		`${env.API_ECOMM_PREFIX}/BIPEStore/ProcessPaymentPix`,
		{
			method: "POST",
			body: JSON.stringify(payload),
			headers: {
				Authorization: `Bearer ${session?.user?.Token}`,
				"Content-Type": "application/json",
			},
		},
	);

	return await res.json();
};

export { checkoutPix };
