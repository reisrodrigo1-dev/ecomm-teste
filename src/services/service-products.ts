"use server";
import { env } from "@/env";
import serviceSession from "@/services/service-session";

import { getToken } from "./service-token";

const getProducts = async (id: number): Promise<ProductList[]> => {
	const serverToken = await getToken();
	const response = await fetch(
		`${env.API_ECOMM_PREFIX}/Products/List?CategoryId=${id}`, // TODO: Change URL
		{
			headers: {
				Authorization: `Bearer ${serverToken}`,
			},
			cache: "force-cache",
		},
	);

	return await response.json();
};

const getSingleProductBySlug = async (urlkey: string): Promise<NewProduct> => {
	const serverToken = await getToken();

	const data = await fetch(
		`${env.API_ECOMM_PREFIX}/Products/IdEcommerce?UrlKey=${urlkey}`,
		{
			headers: {
				Authorization: `Bearer ${serverToken}`,
			},
		},
	);

	return await data.json();
};

const getFavouriteProduct = async () => {
	const session = await serviceSession();

	const data = await fetch(
		`${env.API_ECOMM_PREFIX}/Products/Favourite?CustomerId=${session?.user.CustomerId}`,
		{
			headers: {
				Authorization: `Bearer ${session?.user.Token}`,
			},
		},
	);

	return await data.json();
};

export { getProducts, getSingleProductBySlug, getFavouriteProduct };
