"use client";
import { Spinner } from "@/components/special/spinner";
import { TimerCoupon } from "@/components/timer/timer-coupon-display";
import { FrontendType } from "@/constants/categories-data";
import { checkoutFree } from "@/services/service-checkout";
import { couponService } from "@/services/service-coupon";
import { useCart } from "@/store/cart-store";
import { useCoupon } from "@/store/coupon-store";
import { useSuccessCheckoutModal } from "@/store/success-payment-store";
import { sendGTMEvent } from "@next/third-parties/google";
import { useMutation } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { redirect, usePathname } from "next/navigation";
import { memo, useId } from "react";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

const PaymentCoupon = memo(() => {
	const transactionId = useId();
	const path = usePathname();
	const session = useSession();
	const { products, orderId, subtotal } = useCart();
	const { handleIsModalOpen } = useSuccessCheckoutModal();
	const {
		setCoupon,
		resetCoupon,
		couponName,
		DiscountAmount,
		startTimer,
		restartTimer,
		isTimerRunning,
		pauseTimer,
	} = useCoupon();

	const handleEvent = () =>
		sendGTMEvent({
			event: "purchase",
			ecommerce: {
				transaction_id: transactionId,
				affiliation: "MeuCurso Ecommerce",
				value: subtotal,
				coupon: couponName ?? "",
				items: products.map((item) => ({
					item_id: item.ProductId,
					item_name: item.Name,
					item_category: item.Categories,
					item_price: item.Price,
					quantity: 1,
				})),
			},
		});

	const handleStartTimer = () => {
		if (isTimerRunning) {
			restartTimer(1, resetCoupon); // 1 minuto, reseta cupom quando expira
		} else {
			startTimer(1, resetCoupon); // 1 minuto, reseta cupom quando expira
		}
	};

	const handlePaymentFree = async () => {
		if (!orderId) return;
		const frontendType =
			products.length === 1 ? FrontendType.VEST : FrontendType.DEFAULT;
		try {
			handleEvent();
			const data = await checkoutFree({ OrderId: orderId });

			return handleIsModalOpen({
				req: { ...data, frontendType: frontendType },
				type: "free",
			});
		} catch {
			toast.error("Ocorreu um erro ao finalizar o pedido");
		}
	};

	const { mutateAsync: setCouponMutation, isPending } = useMutation({
		mutationKey: ["set-coupon"],
		mutationFn: async () => {
			const coupon = await couponService({
				orderId: orderId ?? 0,
				coupon: couponName,
			});

			return coupon;
		},
		onSuccess: (discount: number) => {
			setCoupon({ DiscountAmount: discount, couponName });
			handleStartTimer(); // Inicia o timer automaticamente
			toast.success("Cupom aplicado!");
		},
		onError: () => {
			toast.error("Cupom indisponível");
		},
	});

	const handleSetCoupon = async () => {
		if (products.length > 0) {
			return setCouponMutation();
		}
		return toast.error("Não há produtos no carrinho.");
	};

	const handleNextStep = () => {
		if (products.length > 0) {
			pauseTimer();
			handleEvent();
			return redirect("/pagamento");
		}
		if (session.status === "unauthenticated") {
			return toast.error("Faça login para continuar a compra!");
		}
		return toast.error("Não há produtos no carrinho.");
	};

	if (path === "/carrinho")
		return (
			<div className="col gap-4">
				<Input
					className="placeholder:text-gray-400 focus:outline-1 focus:ring-1"
					placeholder="cupom"
					value={couponName}
					onChange={(e) =>
						setCoupon({ DiscountAmount, couponName: e.target.value })
					}
				/>

				<TimerCoupon />

				<Button
					variant={"outline"}
					type="button"
					className="w-full border-accent-primary text-accent-primary hover:text-accent-primary"
					onClick={handleSetCoupon}
					disabled={!couponName || isPending}
				>
					{isPending && <Spinner />}
					Inserir cupom
				</Button>
				{subtotal <= 0 && products.length >= 1 && (
					<Button
						variant={"mc"}
						onClick={handlePaymentFree}
						disabled={isPending}
					>
						Finalizar compra
					</Button>
				)}
				{subtotal > 0 && (
					<Button
						className="w-full bg-accent-primary hover:bg-accent-primary/85"
						onClick={handleNextStep}
						disabled={isPending}
					>
						Prosseguir com a compra
					</Button>
				)}
			</div>
		);
	return null;
});

export { PaymentCoupon };
