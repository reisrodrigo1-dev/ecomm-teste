import { env } from "@/env";
import { getToken } from "./service-token";

const getBanners = async (id: number): Promise<Banner[]> => {
    const token = await getToken();
    const response = await fetch(
        `${env.API_ECOMM_PREFIX}/Banners/List?bannerCategoryId=${id}`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        },
    );

    console.log(response)

    return await response.json();
};

export { getBanners }