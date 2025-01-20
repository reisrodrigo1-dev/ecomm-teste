import { env } from "@/env"
import { getToken } from "./service-token"

const getProducts = async (id: number): Promise<Product[]> => {
    const serverToken = await getToken()
    const response = await fetch(
        `${env.API_ECOMM_PREFIX}/Products/List?CategoryId=${id}`,
        {
            headers: {
                Authorization: `Bearer ${serverToken}`,
            },
            cache: "force-cache"
        },
    )

    return await response.json()
}

export { getProducts }
