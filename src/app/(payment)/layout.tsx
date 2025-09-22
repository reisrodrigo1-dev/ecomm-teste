import { CheckoutHeader } from "@/components/checkout/checkout-header";
import { CheckoutSteps } from "@/components/checkout/checkout-steps";
import { PaymentCard } from "@/components/payment/payment-card";
import { PaymentSuccessModal } from "@/components/payment/payment-success/payment-success-modal";
import { headers } from "next/headers";
import type { ReactNode } from "react";

interface LayoutProps {
	children: ReactNode;
}

export default async function Layout({ children }: LayoutProps) {
	const header = await headers();
	const userAgent = header.get("user-agent");
	const isMobile = userAgent?.match(
		/Android|BlackBerry|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i,
	);

	return (
		<div className="wrapper col w-full items-center justify-center gap-10 divide-y divide-accent pb-10 md:flex-row md:items-start md:justify-between md:gap-0 md:divide-y-0 [&>div]:gap-10">
			<div className="col flex-1 pb-10 md:pb-0">
				<CheckoutHeader />
				<div>{children}</div>
			</div>
			<div className="col sticky top-25 w-full flex-1 items-center md:w-auto md:items-end ">
				{!isMobile && <CheckoutSteps />}
				<PaymentCard />
			</div>

			<PaymentSuccessModal />
		</div>
	);
}
