"use client";
import { CheckoutTypeSelector } from "@/components/checkout/checkout-type-selector";
import { BilletAddressWrapper } from "@/components/form/billet-address-wrapper";
import { CreditCardFieldsWrapper } from "@/components/form/credit-card-fields-wrapper";
import { PaymentSuccessModal } from "@/components/payment/payment-success/payment-success-modal";
import { Form } from "@/components/ui/form";
import { toastData } from "@/constants/toast-data";
import {
	type TCheckoutSchema,
	checkoutSchema,
} from "@/lib/checkout-validation";
import { paymentService } from "@/services/service-checkout";
import { useCart } from "@/store/cart-store";
import { useCoupon } from "@/store/coupon-store";
import { zodResolver } from "@hookform/resolvers/zod";
import { Barcode, CreditCard } from "@phosphor-icons/react/dist/ssr";
import { useMutation } from "@tanstack/react-query";
import { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import { toast } from "sonner";

interface PaymentInfoInterface {
	openModal: boolean;
	type: PaymentType | null;
	data: {
		OrderId: number;
		PaymentLink?: OpenPixResponse["PaymentLink"] | null;
		QrCodeImage?: OpenPixResponse["QrCodeImage"] | null;
		ExpiresDate?: OpenPixResponse["ExpiresDate"] | null;
	};
}

export default function CheckoutPage() {
	const { orderId: OrderId, products } = useCart();
	const { Coupon, handlePixDiscount, isPixSelected: pixState } = useCoupon();

	const [paymentInfo, setPaymentInfo] = useState<PaymentInfoInterface>({
		data: { OrderId: 0 },
		type: null,
		openModal: false,
	});

	const handleOpenModal = ({
		data,
		type,
	}: { data: PaymentInfoInterface["data"]; type: PaymentType }) => {
		if (!data) return setPaymentInfo({ ...paymentInfo, openModal: false });
		return setPaymentInfo({ data, type, openModal: true });
	};

	const { mutateAsync: handlePayment } = useMutation({
		mutationFn: async ({ data, type }: Payment) =>
			await paymentService({ type, data }),

		onSuccess: ({ data, type }) => {
			if (!data) return;
			return handleOpenModal({ data, type: type.paymentMethod });
		},

		onError: (e) => {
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
		},
	});

	const finalizeCheckout = async (data: TCheckoutSchema) => {
		if (products.length <= 0 || !OrderId) return;
		return handlePayment({
			type: data.paymentMethod,
			data: {
				AddressId: data.paymentMethod === "card" ? data.AddressId : null,
				Card: data.paymentMethod === "card" ? { ...data } : null,
				OrderId,
				Coupon,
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
					<CheckoutTypeSelector
						register={form.register}
						value="card"
						defaultChecked
						label="Cartão"
						name="paymentMethod"
						Icon={CreditCard}
					/>

					{false && (
						<CheckoutTypeSelector
							register={form.register}
							value="billet"
							label="Boleto"
							name="paymentMethod"
							Icon={Barcode}
						/>
					)}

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

			<PaymentSuccessModal
				type={paymentInfo.type ?? "pix"}
				data={paymentInfo.data}
				open={paymentInfo.openModal}
			/>
		</Form>
	);
}
