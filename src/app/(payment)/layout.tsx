"use client";
import { CheckoutHeader } from "@/components/checkout/checkout-header";
import { Footer } from "@/components/footer/footer";
import { PaymentCard } from "@/components/payment/payment-card";
import { useCart } from "@/store/cart-store";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";

interface LayoutProps {
	children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
	const { products } = useCart();

	if (products.length <= 0) return redirect("/");

	return (
		<div className="col contain w-full p-10">
			<CheckoutHeader />

			<div className="flex gap-36 py-10">
				<div className="flex-1">{children}</div>
				<PaymentCard />
			</div>
		</div>
	);
}
