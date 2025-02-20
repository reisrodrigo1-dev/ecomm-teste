import { CheckoutHeader } from "@/components/checkout/checkout-header";
import { CheckoutSteps } from "@/components/checkout/checkout-steps";
import { PaymentCard } from "@/components/payment/payment-card";
import type { ReactNode } from "react";

interface LayoutProps {
	children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
	return (
		<div className="contain flex-wrap items-center justify-between gap-10 p-10 [&>div]:gap-10">
			<div className="col items-center">
				<CheckoutHeader />
				{children}
			</div>
			<div className="col items-center">
				<CheckoutSteps />
				<PaymentCard />
			</div>
		</div>
	);
}
