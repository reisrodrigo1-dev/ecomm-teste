"use server";
import { addressTypeId } from "@/constants/address-data";
import { API_URL } from "@/env";
import { api } from "@/lib/api";
import type { TRegisterAddressValidation } from "@/lib/register-address-validation";
import serviceSession from "@/services/service-session";

const fetchAddresses = async ({ CustomerId }: { CustomerId: string }) =>
	(await api.get<Address[]>(`/Student/Address?CustomerId=${CustomerId}`, {
		auth: "session",
	})) ?? [];

const getAddress = async (): Promise<Address[] | []> => {
	const session = await serviceSession();
	if (!session) return [];

	return await fetchAddresses({ ...session.user });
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
): Promise<AddressDetailsResponse> =>
	await api.get(`/StudentAddresses/SearchCEP/${postalCode}`, {
		auth: "session",
	});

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
	});
};

export { getAddressId, getAddressDetails, registerNewAddress, getAddress };
