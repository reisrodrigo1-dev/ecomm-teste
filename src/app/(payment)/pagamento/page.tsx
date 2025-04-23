"use client";
import { CheckoutTypeSelector } from "@/components/checkout/checkout-type-selector";
import { BilletAddressWrapper } from "@/components/form/billet-address-wrapper";
import { CreditCardFieldsWrapper } from "@/components/form/credit-card-fields-wrapper";
import { PixModal } from "@/components/pix/pix-modal";
import { Form } from "@/components/ui/form";
import { toastData } from "@/constants/toast-data";
import {
	type TCheckoutSchema,
	checkoutSchema,
} from "@/lib/checkout-validation";
import { checkoutCreditCard, checkoutPix } from "@/services/service-checkout";
import { useCart } from "@/store/cart-store";
import { useCoupon } from "@/store/coupon-store";
import { usePix } from "@/store/pix-store";
import { zodResolver } from "@hookform/resolvers/zod";
import { Barcode, CreditCard } from "@phosphor-icons/react/dist/ssr";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useCallback, useEffect } from "react";

import { useForm } from "react-hook-form";
import { toast } from "sonner";

export default function CheckoutPage() {
	const { info, setPixInfo, handleModalOpen, isModalOpen } = usePix();
	const { orderId: OrderId, resetCart, products } = useCart();
	const { refresh, push } = useRouter();
	const { Coupon, handlePixDiscount, isPixSelected: pixState } = useCoupon();

	const form = useForm<TCheckoutSchema>({
		resolver: zodResolver(checkoutSchema),
		defaultValues: {
			Number: "",
			CVV: "",
			CPF: "",
			expireDate: "",
			qtyInstallment: "",
			HolderName: "",
			paymentMethod: "card",
			cardType: "recurrent",
		},
	});

	const { mutateAsync: handleCardPayment } = useMutation({
		mutationKey: ["card-checkout"],
		mutationFn: async (data: PaymentCardRequest) => {
			return await checkoutCreditCard(data);
		},
		onError: (e) => {
			if (e instanceof Error) {
				return toast.error(e.message);
			}
			return toast.error(toastData.checkout.error);
		},
		onSuccess: () => refresh(),
	});

	const { mutateAsync: handlePixPayment } = useMutation({
		mutationKey: ["pix-checkout"],
		mutationFn: async (data: PaymentPixRequest) => {
			return await checkoutPix(data);
		},

		onSuccess: (res) => setPixInfo(res),

		onError: (e) => {
			if (e instanceof Error) {
				return toast.error(e.message);
			}
			return toast.error(toastData.checkout.error);
		},
	});

	const finalizeCheckout = async (data: TCheckoutSchema) => {
		if (products.length <= 0 || !OrderId) return;

		switch (data.paymentMethod) {
			case "card":
				return handleCardPayment({
					AddressId: data.AddressId,
					Card: data,
					Coupon,
					OrderId,
				});

			case "pix": {
				return handlePixPayment({ OrderId });
			}
			case "billet":
				console.log("boleto");
				break;
		}
	};

	const pixSelected = form.watch("paymentMethod") === "pix";

	useEffect(() => {
		if (pixSelected) handlePixDiscount();

		if (pixState) handlePixDiscount();
		
	}, [handlePixDiscount, pixSelected, pixState]);

	if (products.length <= 0 || !OrderId) return null;

	return (
		<Form {...form}>
			<form
				onSubmit={form.handleSubmit(finalizeCheckout)}
				id="checkout-form"
				name="checkout-form"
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
				<PixModal
					handleOpen={handleModalOpen}
					open={isModalOpen}
					info={info}
				/>
				<CreditCardFieldsWrapper form={form} />
				<BilletAddressWrapper form={form} />
			</form>
		</Form>
	);
}
