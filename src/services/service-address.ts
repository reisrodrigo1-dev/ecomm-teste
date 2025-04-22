"use server";
import { API_URL } from "@/env";
import type { TRegisterAddressValidation } from "@/lib/register-address-validation";
import serviceSession from "@/services/service-session";

const ADDRESS_DETAIL_URL = "https://cep.awesomeapi.com.br/json/";

const getAddressId = async () => {
	const session = await serviceSession();

	const res = await fetch(
		`${API_URL}/Student/Address?CustomerId=${session?.user?.CustomerId}`,
		{ headers: { Authorization: `Bearer ${session?.user?.Token}` } },
	);

	const data: Address[] = await res.json();

	const addressId = data.find((item) => item.MainAddress);

	return addressId?.StudentAddressId;
};

const getAddressDetails = async (
	postalCode: string,
): Promise<AddressDetailsResponse> => {
	const data = await fetch(`${ADDRESS_DETAIL_URL}/${postalCode}`);

	return data.json();
};

const getStates = async () => {
	const session = await serviceSession();

	const res = await fetch(`${API_URL}/StudentAddresses/ListStates`, {
		headers: { Authorization: `Bearer ${session?.user?.Token}` },
	});

	return await res.json();
};

const getCities = async (stateId: number) => {
	const session = await serviceSession();

	const res = await fetch(
		`${API_URL}/StudentAddresses/ListCities?stateId=${stateId}`,
		{
			headers: { Authorization: `Bearer ${session?.user?.Token}` },
		},
	);

	return await res.json();
};

const registerNewAddress = async (data: TRegisterAddressValidation) => {
	const session = await serviceSession();

	if (!session?.user) return;

	const payload: AddressRegisterRequest = {
		CustomerId: session.user.CustomerId,
		StudentId: session.user.StudentId,
		AddressTypeId: 2,
		FirstName: session.user.Name,
		LastName: "",
		AddressLine1: data.street,
		CityId: data.city,
		PostalCode: data.postalCode,
		MainAddress: data.isMainAddress,
		Number: data.number,
		District: data.district,
		Active: true,
	};

	const res = await fetch(`${API_URL}/StudentAddresses`, {
		method: "POST",
		headers: { Authorization: `Bearer ${session?.user?.Token}` },
		body: JSON.stringify(payload),
	});

	if (!res.ok) throw new Error("Erro ao salvar endereço.");
};

export { getAddressId, getAddressDetails };
