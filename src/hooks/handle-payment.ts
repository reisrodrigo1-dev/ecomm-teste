import { FrontendType } from "@/constants/categories-data";
import { toastData } from "@/constants/toast-data";
import { paymentService } from "@/services/service-checkout";
import { useCart } from "@/store/cart-store";
import { useCoupon } from "@/store/coupon-store";
import { useSuccessCheckoutModal } from "@/store/success-payment-store";
import { sendGTMEvent } from "@next/third-parties/google";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

const usePayment = () => {
	const { products, setLoadingPayment, subtotal, resetCart } = useCart();
	const { handleIsModalOpen } = useSuccessCheckoutModal();

	const { couponName } = useCoupon();

	const prevState = {
		products,
		subtotal,
		couponName,
	};

	return useMutation({
		mutationFn: async ({ data, type }: Payment) => {
			setLoadingPayment();

			const res = await paymentService({ type, data });

			if (res?.error) throw new Error(res.error);

			return { type, data: res.data };
		},

		onSuccess: ({ data, type }) => {
			if (type === "card" && prevState.subtotal > 0) {
				sendGTMEvent({
					event: "purchase",
					ecommerce: {
						transaction_id: crypto.randomUUID(),
						currency: "BRL",
						value: prevState.subtotal,
						coupon: prevState.couponName,

						items: prevState.products.map((item) => ({
							item_id: item.ProductId,
							item_name: item.Name,
							price: item.SpecialPrice,
							quantity: 1,
						})),
					},
				});
			}

			if (!data) return;
			setLoadingPayment();
			resetCart();
			return handleIsModalOpen({
				req: { ...data, frontendType: FrontendType.DEFAULT },
				type,
			});
		},

		onError: (e) => {
			setLoadingPayment();
			if (e instanceof Error) return toast.error(e.message);
			return toast.error(toastData.checkout.error);
		},
	});
};

export { usePayment };
