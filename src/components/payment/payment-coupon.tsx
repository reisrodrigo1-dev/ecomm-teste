"use client";
import { cn } from "@/lib/utils";
import { useCart } from "@/store/cart-store";
import { useCoupon } from "@/store/coupon-store";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { TimerCoupon, type TimerCouponRef } from "../timer/timer-coupon";
import { Button, buttonVariants } from "../ui/button";
import { Input } from "../ui/input";

// ... other imports

const PaymentCoupon = () => {
	const path = usePathname();
	const { setCoupon, resetCoupon, checkoutDetails } = useCoupon();
	const { products } = useCart();
	const [startTimer, setStartTimer] = useState<boolean>(false);
	const [couponName, setCouponName] = useState("");

	// Create ref for TimerCoupon
	const timerRef = useRef<TimerCouponRef>(null);

	const urlkeys = products.map((item) => item.UrlKey);

	const handleStart = () => {
		try {
			setCoupon({ urlkeys: urlkeys, coupon: couponName });

			console.log(checkoutDetails.DiscountAmount);
			if (checkoutDetails.DiscountAmount !== 0) {
				if (startTimer) {
					setStartTimer(true);
					timerRef.current?.start();
					return;
				}
				timerRef.current?.restart();
			}
		} catch (e) {}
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
					maxTime={0.1}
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

				<Link
					className={cn(
						buttonVariants({
							variant: "default",
						}),
						"w-full bg-accent-primary",
					)}
					href="/checkout"
				>
					Prosseguir com a compra
				</Link>
			</div>
		);
	return null;
};

export { PaymentCoupon };
