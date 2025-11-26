"use server";

import type { CategoryIds } from "@/constants/categories-data";
import { api } from "@/lib/api";
import { removeDuplicateProducts } from "@/lib/utils";
import serviceSession from "@/services/service-session";
import { cookies } from "next/headers";
import { cache } from "react";

const getProducts = async (id: CategoryIds): Promise<ProductList[]> => {
	const response = await api.get<ProductList[]>(
		`/Products/ListEcommerce?CategoryId=${id}`,
		{ cacheable: "force-cache", revalidate: 3600 }, // 1 Hour
	);

	if (response.length <= 0)
		throw new Error(`Categorias de produtos ${id} não foram encontrados.`);

	return response;
};

const getSingleProductBySlug = cache(
	async (urlkey: string) =>
		await api.get<Product>(`/Products/IdEcommerce?UrlKey=${urlkey}`),
);

const getFavouriteProduct = async () => {
	const session = await serviceSession();

	if (!session)
		throw new Error("Sessão expirada. Por favor, faça login novamente.");

	return await api.get(
		`/Products/Favourite?CustomerId=${session.user.CustomerId}`,
		{ auth: "session" },
	);
};

const registerSearch = async ({ search }: { search: string }) => {
	const session = await serviceSession();
	const cookie = await cookies();
	const CookieId = cookie.get("search-cookie-id")?.value;

	if (!CookieId) return;

	await api.post<null, RegisterSearchRequest>(
		"/RegisterSearch",
		{
			CookieId,
			Search: search,
			StudentId: session?.user.StudentId ?? null,
		},
		"server",
	);
};

const getSearchProductList = async ({ search }: { search: string }) => {
	await registerSearch({ search });

	const data = await api.get<ProductList[]>(
		`/Products/List?Name=${encodeURIComponent(search)}`,
		{
			cacheable: "force-cache",
			revalidate: 3600, // 1 Hour
		},
	);

	// exclui produtos com id duplicado
	return [...new Map(data.map((item) => [item.ProductId, item])).values()];
};

const getProductsAdvDoFuturo = async ({
	coursesIds,
}: {
	coursesIds: CategoryIds[];
}) => {
	const [first, second, third] = await Promise.all(
		coursesIds.map(async (id) => {
			try {
				const data = await getProducts(id);
				return data;
			} catch (e) {
				return [];
			}
		}),
	);

	const uniqueProducts = removeDuplicateProducts([first, second, third]);

	console.log(uniqueProducts);

	return uniqueProducts;
};

export {
	registerSearch,
	getProducts,
	getFavouriteProduct,
	getSearchProductList,
	getSingleProductBySlug,
	getProductsAdvDoFuturo,
};
