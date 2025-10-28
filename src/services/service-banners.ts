"use server";
import type { BannerId } from "@/constants/banners-data";
import { api } from "@/lib/api";

const getBanners = async (id: BannerId): Promise<Banner[]> => {
	const response = await api.get<Banner[]>(
		`/Banners/List?bannerCategoryId=${id}`,
		{
			cacheable: "force-cache",
			revalidate: 60 * 15, // 15 min
		},
	);

	return response
		.filter((item) => item.Active)
		.sort((a, b) => a.Order - b.Order);
};

export { getBanners };
