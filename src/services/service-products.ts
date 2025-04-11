"use server";
import serviceSession from "@/services/service-session";

import { getToken } from "./service-token";
import { cache } from "react";
import { API_URL } from "@/env/server";

const getProducts = async (id: number): Promise<ProductList[]> => {
	const serverToken = await getToken();

	const response = await fetch(
		`${API_URL}/Products/ListEcommerce?CategoryId=${id}`,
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

	if (!response.ok || data.length <= 0)
		throw new Error(`Categorias de produtos ${id} não foram encontrados.`);

	return data;
};

const getSingleProductBySlug = cache(
	async (urlkey: string): Promise<Product> => {
		const serverToken = await getToken();

		const res = await fetch(
			`${API_URL}/Products/IdEcommerce?UrlKey=${urlkey}`,
			{
				headers: {
					Authorization: `Bearer ${serverToken}`,
				},
			},
		);

		return await res.json();
	},
);

const getFavouriteProduct = async () => {
	const session = await serviceSession();

	const data = await fetch(
		`${API_URL}/Products/Favourite?CustomerId=${session?.user.CustomerId}`,
		{
			headers: {
				Authorization: `Bearer ${session?.user.Token}`,
			},
		},
	);

	return await data.json();
};

const getSearchProductList = async ({
	name,
}: { name: string }): Promise<Product[]> => {
	const serverToken = await getToken();

	const data = await fetch(
		`${API_URL}/Products/List?Name=${name}`,
		{
			headers: {
				Authorization: `Bearer ${serverToken}`,
			},
			cache: "force-cache",
			next: { revalidate: 3600 }, // 1 hour
		},
	);

	return await data.json();
};

export {
	getProducts,
	getSingleProductBySlug,
	getFavouriteProduct,
	getSearchProductList,
};
