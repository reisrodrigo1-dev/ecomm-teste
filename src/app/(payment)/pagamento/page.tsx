"use client";
import { TypeSelector } from "@/components/checkout/checkout-type-selector";
import { BilletAddressWrapper } from "@/components/form/billet-address-wrapper";
import { CreditCardFieldsWrapper } from "@/components/form/credit-card-fields-wrapper";
import { Form } from "@/components/ui/form";
import { FrontendType } from "@/constants/categories-data";
import { toastData } from "@/constants/toast-data";
import {
	type TCheckoutSchema,
	checkoutSchema,
} from "@/lib/checkout-validation";
import { paymentService } from "@/services/service-checkout";
import { useCart } from "@/store/cart-store";
import { useCoupon } from "@/store/coupon-store";
import { useSuccessCheckoutModal } from "@/store/success-payment-store";
import { zodResolver } from "@hookform/resolvers/zod";
import { sendGTMEvent } from "@next/third-parties/google";
import { BarcodeIcon, CreditCardIcon } from "@phosphor-icons/react/dist/ssr";
import { useMutation } from "@tanstack/react-query";
import { useEffect, useId } from "react";

import { useForm } from "react-hook-form";
import { toast } from "sonner";

export default function CheckoutPage() {
	const { orderId: OrderId, products, setLoadingPayment, subtotal } = useCart();

	const {
		couponName,
		handlePixDiscount,
		isPixSelected: pixState,
	} = useCoupon();

	const prevState = {
		products,
		subtotal,
		couponName,
	};
	const transaction_id = useId();
	const { handleIsModalOpen } = useSuccessCheckoutModal();

	const { mutateAsync: handlePayment } = useMutation({
		mutationFn: async ({ data, type }: Payment) => {
			setLoadingPayment();
			return await paymentService({ type, data });
		},

		onSuccess: ({ data, type }) => {
			if (type === "card" || type === "free") {
				sendGTMEvent({
					event: "purchase",
					ecommerce: {
						transaction_id,
						affiliation: "MeuCurso Ecommerce",
						value: prevState.subtotal,
						coupon: prevState.couponName,

						items: prevState.products.map((item) => ({
							item_id: item.ProductId,
							item_name: item.Name,
							item_category: item.Categories,
							price: item.Price,
							quantity: 1,
						})),
					},
				});
			}
			if (!data) return;
			setLoadingPayment();
			return handleIsModalOpen({
				req: { ...data, frontendType: FrontendType.DEFAULT },
				type,
			});
		},

		onError: (e) => {
			setLoadingPayment();
			if (e instanceof Error) return toast.error(e.message);
			return toast.error(toastData.checkout.error);
		},
	});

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
			cardType: "credit",
		} as TCheckoutSchema,
	});

	const finalizeCheckout = async (data: TCheckoutSchema) => {
		if (products.length <= 0 || !OrderId) return;

		return handlePayment({
			type: data.paymentMethod,
			data: {
				AddressId: data.paymentMethod === "card" ? data.AddressId : null,
				Card: data.paymentMethod === "card" ? { ...data } : null,
				OrderId,
				couponName,
			},
		});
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
				<div className="flex gap-5">
					<TypeSelector
						register={form.register}
						value="card"
						defaultChecked
						label="Cartão"
						name="paymentMethod"
						Icon={CreditCardIcon}
					/>

					{false && (
						<TypeSelector
							register={form.register}
							value="billet"
							label="Boleto"
							name="paymentMethod"
							Icon={BarcodeIcon}
						/>
					)}

					<TypeSelector
						register={form.register}
						value="pix"
						label="PIX"
						name="paymentMethod"
						img={{ name: "Icone pix", src: "/icons/pix.svg" }}
					/>
				</div>
				{form.watch("paymentMethod") === "pix" && (
					<div className="mt-20 w-max rounded-lg border border-red-500/60 bg-accent-primary/20 p-2 font-poppins">
						<p>
							Clique em{" "}
							<i className="animate-pulse font-bold text-accent-primary">
								Finalizar Compra
							</i>{" "}
							para gerar seu pedido e o código PIX
						</p>
					</div>
				)}
				<CreditCardFieldsWrapper form={form} />
				<BilletAddressWrapper form={form} />
			</form>
		</Form>
	);
}
