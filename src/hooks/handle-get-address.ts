import { getAddressId } from "@/services/service-address";
import { useQuery } from "@tanstack/react-query";

const useAddressId = () =>
	useQuery({
		queryKey: ["get-address"],
		queryFn: () => getAddressId(),
	});

export { useAddressId };
