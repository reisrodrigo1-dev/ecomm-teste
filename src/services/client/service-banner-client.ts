import type { BannerId } from "@/constants/banners-data";
import { getBanners } from "@/services/service-banners";
import { useQuery } from "@tanstack/react-query";

const useBanner = (id: BannerId) =>
	useQuery({
		queryKey: ["get-banners"],
		queryFn: () => getBanners(id),
	});

export { useBanner };
