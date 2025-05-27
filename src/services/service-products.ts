"use server";

import serviceSession from "@/services/service-session";
import { cache } from "react";
import { createId } from "@paralleldrive/cuid2";
import { api } from "@/lib/api";
import type { CategoryIds } from "@/constants/categories-data";
import { removeDuplicateProducts } from "@/lib/utils";
import { cookies } from "next/headers";

const getProducts = async (id: CategoryIds): Promise<ProductList[]> => {
  const response = await api.get<ProductList[]>(
    `/Products/ListEcommerce?CategoryId=${id}`,
    { cacheable: true, revalidate: 3600 } // 1 Hour
  );

  if (response.length <= 0)
    throw new Error(`Categorias de produtos ${id} não foram encontrados.`);

  return response;
};

const getSingleProductBySlug = cache(
  async (urlkey: string) =>
    await api.get<Product>(`/Products/IdEcommerce?UrlKey=${urlkey}`)
);

const getFavouriteProduct = async () => {
  const session = await serviceSession();

  return await api.get(
    `/Products/Favourite?CustomerId=${session?.user.CustomerId}`,
    { auth: "session" }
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
    "server"
  );
};

const getSearchProductList = async ({ search }: { search: string }) => {
  await registerSearch({ search });

  return await api.get<ProductList[]>(`/Products/List?Name=${search}`, {
    cacheable: true,
    revalidate: 3600, // 1 Hour
  });
};

const getProductsAdvDoFuturo = async ({
  coursesIds,
}: {
  coursesIds: CategoryIds[];
}) => {
  const [first, second, third] = await Promise.all(
    coursesIds.map(async (id) => {
      return await getProducts(id);
    })
  );

  const uniqueProducts = removeDuplicateProducts([first, second, third]);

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
