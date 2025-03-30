"use server";
import { env } from "@/env";
import serviceSession from "@/services/service-session";

import { getToken } from "./service-token";

const getProducts = async (id: number): Promise<ProductList[]> => {
	const serverToken = await getToken();

	const response = await fetch(
		`${env.API_ECOMM_PREFIX}/Products/ListEcommerce?CategoryId=${id}`,
		{
			headers: {
				Authorization: `Bearer ${serverToken}`,
				"Content-Type": "application/json",
			},
			cache: "force-cache",
			next: { revalidate: 3600 }, // 1 hour
		},
	);
	const data: ProductList[] = await response.json();

	if (!response.ok || data.length <= 0) {
		console.log(data, id, response);
		throw new Error(`Categorias de produtos ${id} não foram encontrados.`);
	}

	return data;
};

const getSingleProductBySlug = async (urlkey: string): Promise<Product> => {
	const serverToken = await getToken();

	const res = await fetch(
		`${env.API_ECOMM_PREFIX}/Products/IdEcommerce?UrlKey=${urlkey}`,
		{
			headers: {
				Authorization: `Bearer ${serverToken}`,
			},
		},
	);

	return await res.json();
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
