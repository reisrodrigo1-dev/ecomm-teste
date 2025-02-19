import { getOrderDetail } from "@/services/service-orders";
import { useQuery } from "@tanstack/react-query";

const useOrderDetails = () =>
	useQuery<OrderDetails[]>({
		queryKey: ["orders-list"],
		queryFn: getOrderDetail,
	});

export { useOrderDetails };
