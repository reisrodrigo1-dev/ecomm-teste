"use client";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Timer } from "../timer/timer";
import { Button, buttonVariants } from "../ui/button";
import { Input } from "../ui/input";

interface PaymentCouponProps {}

const PaymentCoupon = (props: PaymentCouponProps) => {
	const path = usePathname();
	const [coupon, setCoupon] = useState({
		coupon: "",
		couponText: "",
		couponValue: "",
	});

	if (path === "/carrinho")
		return (
			<div className="col gap-4">
				<Input
					className="placeholder:text-gray-400 focus:outline-1 focus:ring-1"
					placeholder="cupom"
					value={coupon.couponValue}
					onChange={(e) =>
						setCoupon({ ...coupon, couponValue: e.target.value })
					}
				/>
				<Timer
					maxTime={1}
					message={`Seu cupom expira em: ${String(1).padStart(2, "0")}:${String(0).padStart(2, "0")}.`}
				/>
				<Button
					variant={"outline"}
					type="button"
					onClick={() => console.log("oi")}
					className="w-full border-accent-primary text-accent-primary hover:text-accent-primary"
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

export { PaymentCoupon, type PaymentCouponProps };
