"use server";
import { env } from "@/env";
import serviceSession from "@/services/service-session";

const getAddressId = async () => {
	const session = await serviceSession();

	const res = await fetch(
		`${env.API_ECOMM_PREFIX}/Student/Address?CustomerId=${session?.user?.CustomerId}`,
		{ headers: { Authorization: `Bearer ${session?.user?.Token}` } },
	);

	const data: Address[] = await res.json();

	const addressId = data.find((item) => item.MainAddress);

	return addressId?.StudentAddressId;
};

export { getAddressId };
