import { env } from "@/env";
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

	console.log(urlkey);

	const data = await fetch(
		`${env.API_ECOMM_PREFIX}/Products/Id?UrlKey=${urlkey}`,
		{
			headers: {
				Authorization: `Bearer ${serverToken}`,
			},
		},
	);

	if (!data.ok) throw new Error("Produto não encontrado");
	return await data.json();
};

export { getProducts, getSingleProductBySlug };
