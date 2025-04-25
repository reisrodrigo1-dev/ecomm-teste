"use server";
import { addressTypeId } from "@/constants/address-data";
import { API_URL } from "@/env";
import { api } from "@/lib/api";
import type { TRegisterAddressValidation } from "@/lib/register-address-validation";
import serviceSession from "@/services/service-session";

const fetchAddresses = async ({
	Token,
	CustomerId,
}: { Token: string; CustomerId: string }): Promise<Address[]> => {
	const res = await fetch(
		`${API_URL}/Student/Address?CustomerId=${CustomerId}`,
		{
			headers: { Authorization: `Bearer ${Token}` },
		},
	);

	if (!res.ok) return [];

	return res.json();
};

const getAddress = async (): Promise<Address[]> => {
	const session = await serviceSession();
	if (!session) return [];

	return fetchAddresses({ ...session.user });
};

const getAddressId = async () => {
	const session = await serviceSession();
	if (!session) return null;

	const addresses = await fetchAddresses({ ...session.user });

	const addressId = addresses.find((item) => item.MainAddress);

	return addressId?.StudentAddressId ?? null;
};
const getAddressDetails = async (
	postalCode: string,
): Promise<AddressDetailsResponse> => {
	const session = await serviceSession();

	const data = await fetch(`${API_URL}`, {
		headers: { Authorization: `Bearer ${session?.user?.Token}` },
	});

	return data.json();
};

const registerNewAddress = async (data: TRegisterAddressValidation) => {
	const session = await serviceSession();

	if (!session) throw new Error("Unauthorized");

	const fullName = data.name.split(" ");

	const FirstName = fullName[0];
	// Gambiarra monstruosa pra pegar o ultimo nome sem colocar mais campos
	const LastName = (fullName.length > 1 && fullName.at(-1)) || "";

	return await api.post<AddressRegisterRequest>("/StudentAddresses", {
		data: {
			Active: true,
			AddressLine1: data.street,
			AddressTypeId: addressTypeId.BILLING,
			CityId: data.city,
			CustomerId: session.user.CustomerId,
			District: data.district,
			MainAddress: data.isMainAddress,
			Number: data.number,
			PostalCode: data.postalCode,
			StudentId: session.user.StudentId,
			FirstName,
			LastName,
		},
		auth: session.user.Token,
	});
};

export { getAddressId, getAddressDetails, registerNewAddress, getAddress };
