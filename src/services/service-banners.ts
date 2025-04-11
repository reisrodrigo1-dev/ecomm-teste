"use server";
import type { BannerId } from "@/constants/banners-data";
import { getToken } from "./service-token";
import { API_URL } from "@/env/server";

const getBanners = async (id: BannerId): Promise<Banner[]> => {
	const token = await getToken();
	const response = await fetch(
		`${API_URL}/Banners/List?bannerCategoryId=${id}`,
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
