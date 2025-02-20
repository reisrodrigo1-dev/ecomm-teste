"use client";
import { CreditCardFieldsWrapper } from "@/components/form/credit-card-fields-wrapper";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import {
	type TCheckoutSchema,
	checkoutSchema,
} from "@/lib/checkout-validation";
import { formatCardNumber } from "@/lib/utils-checkout";
import { getAddressId } from "@/services/service-address";
import { checkoutPix } from "@/services/service-checkout";
import { useCart } from "@/store/cart-store";
import { useCoupon } from "@/store/coupon-store";
import { zodResolver } from "@hookform/resolvers/zod";
import { CreditCard } from "@phosphor-icons/react/dist/ssr";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useForm } from "react-hook-form";

export default function CheckoutPage() {
	const { orderId } = useCart();
	const { coupon } = useCoupon();
	const form = useForm<TCheckoutSchema>({
		resolver: zodResolver(checkoutSchema),
		defaultValues: {
			cardNumber: "",
			cvc: "",
			document: "",
			expireDate: "",
			installment: "",
			name: "",
			paymentMethod: "credit-card",
		},
	});

	const finalizeCheckout = async (data: TCheckoutSchema) => {
		switch (data.paymentMethod) {
			case "credit-card": {
				// try {
				// await checkoutPix({})
				// }

				break;
			}
			case "pix": {
				if (orderId) {
					try {
						const checkout = await checkoutPix({
							Coupon: coupon,
							OrderId: orderId,
							OrderShippingPackage: [],
							BillingAddressId: 0,
							ShippingAddressId: 0,
						});
					} catch {}
				}

				break;
			}
		}
	};

	return (
		<Form {...form}>
			<form
				onSubmit={form.handleSubmit(finalizeCheckout)}
				id="checkout-form"
				className="col gap-5"
			>
				<div className="col max-w-[600px] lg:max-w-[700px] 2xl:max-w-none">
					<label className="peer flex w-max cursor-pointer items-center gap-5 rounded-lg border p-3 transition-colors duration-200 hover:bg-accent-primary/5 has-checked:border-accent-primary/20 has-checked:bg-accent-primary/10">
						<input
							defaultChecked
							type="radio"
							value={"credit-card"}
							className="peer/pix sr-only"
							{...form.register("paymentMethod")}
						/>
						<div className="size-3 rounded-full outline-hidden ring ring-neutral-400/40 ring-offset-2 ring-offset-background peer-checked/pix:bg-accent-primary" />
						Cartão
						<CreditCard size={24} />
					</label>
					<CreditCardFieldsWrapper form={form} />
				</div>
				<label className="peer flex w-max cursor-pointer items-center gap-5 rounded-lg border p-3 transition-colors duration-200 hover:bg-accent-primary/5 has-checked:border-accent-primary/20 has-checked:bg-accent-primary/10">
					<input
						{...form.register("paymentMethod")}
						value={"pix"}
						type="radio"
						className="peer/pix sr-only"
					/>
					<div className="size-3 rounded-full outline-hidden ring ring-neutral-400/40 ring-offset-2 ring-offset-background peer-checked/pix:bg-accent-primary" />
					Pagamento via PIX
					<Image
						alt="pix icon"
						width={24}
						height={24}
						src={"/icons/pix.svg"}
					/>
				</label>
			</form>
		</Form>
	);
}
