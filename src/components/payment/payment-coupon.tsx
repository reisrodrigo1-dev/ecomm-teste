"use client";
import { Spinner } from "@/components/special/spinner";
import {
	couponServiceLogged,
	couponServiceNotLogged,
} from "@/services/service-coupon";
import { useCart } from "@/store/cart-store";
import { useCoupon } from "@/store/coupon-store";
import { useMutation } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { redirect, usePathname } from "next/navigation";
import { memo, useRef, useState } from "react";
import { toast } from "sonner";
import { TimerCoupon, type TimerCouponRef } from "../timer/timer-coupon";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

const PaymentCoupon = memo(() => {
	const path = usePathname();
	const session = useSession();

	const { products, orderId } = useCart();
	const { setCoupon, resetCoupon } = useCoupon();

	const [startTimer, setStartTimer] = useState<boolean>(false);
	const [couponName, setCouponName] = useState("");

	// Create ref for TimerCoupon
	const timerRef = useRef<TimerCouponRef>(null);

	// This const is for when the user is not logged and he tries to use a coupon
	// we send all of the cart's urlkeys to the api so the api returns the % off values
	const urlkeys = products.map((item) => item.URLKey);

	// Function returns the sum of all discounts of every product in cart
	const notLoggedCoupon = async () =>
		await couponServiceNotLogged({
			coupon: couponName,
			urlkeys: urlkeys,
		});

	// Function returns the discount value directly by the back-end
	const loggedCoupon = async () =>
		await couponServiceLogged({
			orderId: orderId ?? 0,
			coupon: couponName,
		});

	const handleStartTimer = () => {
		if (startTimer) timerRef.current?.restart();

		if (!startTimer) {
			setStartTimer(true);
			timerRef.current?.start();
		}
	};

	const { mutateAsync: setCouponMutation, isPending } = useMutation({
		mutationKey: ["set-coupon"],
		mutationFn: async () => {
			switch (session.status) {
				case "authenticated": {
					const discount = await loggedCoupon();
					setCoupon({ DiscountAmount: discount, Coupon: couponName });
					break;
				}
				case "unauthenticated": {
					const discount = await notLoggedCoupon();
					setCoupon({ DiscountAmount: discount, Coupon: couponName });
					break;
				}
				default:
					toast.error("algo deu errado");
					break;
			}
		},
		onSuccess: () => {
			toast.success("Cupom aplicado!");
			handleStartTimer();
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
					onChange={(e) => setCouponName(e.target.value)}
				/>
				<TimerCoupon
					ref={timerRef}
					callback={resetCoupon}
					maxTime={1}
				/>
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

				<Button
					className="w-full bg-accent-primary hover:bg-accent-primary/85"
					onClick={handleNextStep}
					disabled={isPending}
				>
					Prosseguir com a compra
				</Button>
			</div>
		);
	return null;
});

export { PaymentCoupon };
