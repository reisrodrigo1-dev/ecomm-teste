"use server";
import { env } from "@/env";
import { updateChildrenSelected } from "@/lib/utils";
import { getToken } from "./service-token";

const getProducts = async (id: number): Promise<Product[]> => {
	const serverToken = await getToken();
	const response = await fetch(
		`${env.API_ECOMM_PREFIX}/Products/List?CategoryId=${id}`,
		{
			headers: {
				Authorization: `Bearer ${serverToken}`,
			},
			cache: "force-cache",
		},
	);

	return await response.json();
};

const getSingleProductBySlug = async (urlkey: string): Promise<Product> => {
	const serverToken = await getToken();

	const data = await fetch(
		`${env.API_ECOMM_PREFIX}/Products/Id?UrlKey=${urlkey}`,
		{
			headers: {
				Authorization: `Bearer ${serverToken}`,
			},
		},
	);

	const product = await data.json();

	const updatedProduct = updateChildrenSelected(product);

	return updatedProduct;
};

export { getProducts, getSingleProductBySlug };
