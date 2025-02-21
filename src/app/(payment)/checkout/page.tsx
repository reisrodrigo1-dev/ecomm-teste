"use client";
import { CheckoutTypeSelector } from "@/components/checkout/checkout-type-selector";
import { BilletAddressWrapper } from "@/components/form/billet-address-wrapper";
import { CreditCardFieldsWrapper } from "@/components/form/credit-card-fields-wrapper";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { RadioGroup } from "@/components/ui/radio-group";
import {
	type TCheckoutSchema,
	checkoutSchema,
} from "@/lib/checkout-validation";
import { useCart } from "@/store/cart-store";
import { useCoupon } from "@/store/coupon-store";
import { zodResolver } from "@hookform/resolvers/zod";
import type { Icon } from "@phosphor-icons/react/dist/lib/types";
import {
	Barcode,
	Cardholder,
	CreditCard,
} from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import { useForm } from "react-hook-form";

export default function CheckoutPage() {
	const { orderId } = useCart();
	const { Coupon } = useCoupon();
	const form = useForm<TCheckoutSchema>({
		resolver: zodResolver(checkoutSchema),
		defaultValues: {
			cardNumber: "",
			cvc: "",
			document: "",
			expireDate: "",
			installment: "",
			name: "",
			paymentMethod: "card",
			type: "debit",
		},
	});

	const finalizeCheckout = async (data: TCheckoutSchema) => {
		switch (data.paymentMethod) {
			case "card": {
				break;
			}
			case "pix": {
				if (orderId) {
					try {
						const data: PaymentPixRequest = {
							Coupon,
							OrderId: orderId,
						};

						console.log(data);
					} catch {}
				}
				break;
			}
			case "billet":
				console.log("boleto");
				break;
		}
	};

	return (
		<Form {...form}>
			<form
				onSubmit={form.handleSubmit(finalizeCheckout)}
				id="checkout-form"
				className="col"
			>
				<div className="flex justify-between">
					<CheckoutTypeSelector
						register={form.register}
						value="card"
						defaultChecked
						label="Cartão"
						name="paymentMethod"
						Icon={CreditCard}
					/>

					<CheckoutTypeSelector
						register={form.register}
						value="billet"
						label="Boleto"
						name="paymentMethod"
						Icon={Barcode}
					/>

					<CheckoutTypeSelector
						register={form.register}
						value="pix"
						label="PIX"
						name="paymentMethod"
						img={{ name: "Icone pix", src: "/icons/pix.svg" }}
					/>
				</div>
				<CreditCardFieldsWrapper form={form} />
				<BilletAddressWrapper form={form} />
			</form>
		</Form>
	);
}
