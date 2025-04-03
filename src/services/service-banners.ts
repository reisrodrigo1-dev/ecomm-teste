"use server";
import type { BannerId } from "@/constants/banners-data";
import { env } from "@/env";
import { getToken } from "./service-token";

const getBanners = async (id: BannerId): Promise<Banner[]> => {
	const token = await getToken();
	const response = await fetch(
		`${env.API_ECOMM_PREFIX}/Banners/List?bannerCategoryId=${id}`,
		{
			headers: {
				Authorization: `Bearer ${token}`,
			},
			cache: "force-cache",
			next: { revalidate: 60 * 15 }, // 15 min
		},
	);

	const banners: Banner[] = await response.json();

	return banners
		.filter((item) => item.Active)
		.sort((a, b) => a.Order - b.Order);
};

export { getBanners };
