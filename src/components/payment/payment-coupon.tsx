"use client";
import { cn } from "@/lib/utils";
import { couponService } from "@/services/service-coupon";
import serviceSession from "@/services/service-session";
import { useCart } from "@/store/cart-store";
import { useCoupon } from "@/store/coupon-store";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { redirect, usePathname } from "next/navigation";
import { memo, useRef, useState } from "react";
import { toast } from "sonner";
import { TimerCoupon, type TimerCouponRef } from "../timer/timer-coupon";
import { Button, buttonVariants } from "../ui/button";
import { Input } from "../ui/input";

// ... other imports

const PaymentCoupon = memo(() => {
	const path = usePathname();
	const { products } = useCart();
	const session = useSession();
	const { setCoupon, resetCoupon } = useCoupon();
	const [startTimer, setStartTimer] = useState<boolean>(false);
	const [couponName, setCouponName] = useState("");

	// Create ref for TimerCoupon
	const timerRef = useRef<TimerCouponRef>(null);

	const urlkeys = products.map((item) => item.URLKey);

	const handleStart = async () => {
		if (products.length > 0)
			try {
				const { DiscountAmount } = await couponService({
					couponName,
					urlkeys: urlkeys,
				});

				setCoupon({ DiscountAmount });

				if (DiscountAmount) {
					if (startTimer) {
						setStartTimer(true);
						timerRef.current?.start();
						return;
					}
					timerRef.current?.restart();
				}

				toast.success("Cupom aplicado!");
			} catch (_e) {
				toast.error("Cupom indisponível");
			}
		return toast.error("Não há produtos no carrinho.");
	};

	const handlePurchase = () => {
		if (products.length > 0) {
			return toast.error("Não há produtos no carrinho.");
		}

		if (session.status === "unauthenticated") {
			return toast.error("Faça login para continuar a compra!");
		}

		return redirect("/checkout");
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
					onClick={handleStart}
					disabled={!couponName}
				>
					Inserir cupom
				</Button>

				<Button
					className="w-full bg-accent-primary"
					onClick={handlePurchase}
				>
					Prosseguir com a compra
				</Button>
			</div>
		);
	return null;
});

export { PaymentCoupon };
