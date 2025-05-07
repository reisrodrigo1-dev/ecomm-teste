"use client";
import { CheckoutTypeSelector } from "@/components/checkout/checkout-type-selector";
import { BilletAddressWrapper } from "@/components/form/billet-address-wrapper";
import { CreditCardFieldsWrapper } from "@/components/form/credit-card-fields-wrapper";
import { CreditCardSuccessModal } from "@/components/payment/payment-success/credit-card-success-modal";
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
import { zodResolver } from "@hookform/resolvers/zod";
import { Barcode, CreditCard } from "@phosphor-icons/react/dist/ssr";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import { toast } from "sonner";

interface PaymentInfoInterface {
	pixInfo?: {
		ExpiresDate: string;
		OrderId: number;
		PaymentLink: string;
		QrCodeImage: string;
	};
	creditCardInfo?: {
		OrderId: number;
	};
	pixModalOpen: boolean;
	creditCardModalOpen: boolean;
}

export default function CheckoutPage() {
	const [paymentInfo, setPaymentInfo] = useState<PaymentInfoInterface>({
		pixInfo: {
			ExpiresDate: "",
			OrderId: 0,
			PaymentLink: "",
			QrCodeImage: "",
		},
		creditCardInfo: {
			OrderId: 0,
		},
		pixModalOpen: false,
		creditCardModalOpen: false,
	});

	const handleOpenPixSuccessModal = (
		data?: PaymentInfoInterface["pixInfo"],
	) => {
		if (!data) return setPaymentInfo({ ...paymentInfo, pixModalOpen: false });
		return setPaymentInfo({
			...paymentInfo,
			pixModalOpen: true,
			pixInfo: data,
		});
	};

	const handleOpenCreditCardModal = (
		data?: PaymentInfoInterface["creditCardInfo"],
	) => {
		if (!data)
			return setPaymentInfo({ ...paymentInfo, creditCardModalOpen: false });
		return setPaymentInfo({
			...paymentInfo,
			creditCardInfo: data,
			creditCardModalOpen: true,
		});
	};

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
			cardType: "credit",
		},
	});

	const { mutateAsync: handleCardPayment } = useMutation({
		mutationKey: ["card-checkout"],
		mutationFn: async (data: PaymentCardRequest) =>
			await checkoutCreditCard(data),
		onSuccess: (res) => handleOpenCreditCardModal({ OrderId: res.OrderId }),
		onError: (e) => {
			if (e instanceof Error) return toast.error(e.message);
			return toast.error(toastData.checkout.error);
		},
	});

	const { mutateAsync: handlePixPayment } = useMutation({
		mutationKey: ["pix-checkout"],
		mutationFn: async (data: PaymentPixRequest) => await checkoutPix(data),
		onSuccess: (res) => handleOpenPixSuccessModal(res),
		onError: (e) => {
			if (e instanceof Error) return toast.error(e.message);
			return toast.error(toastData.checkout.error);
		},
	});

	const finalizeCheckout = async (data: TCheckoutSchema) => {
		if (products.length <= 0 || !OrderId) return;

		switch (data.paymentMethod) {
			case "card":
				if (data.cardType === "recurrent") break;
				return handleCardPayment({
					AddressId: data.AddressId,
					Card: data,
					Coupon,
					OrderId,
				});

			case "pix":
				return handlePixPayment({ OrderId });
			case "billet":
				break;
			default:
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
			<CreditCardSuccessModal
				info={{ OrderId: paymentInfo.creditCardInfo?.OrderId }}
				open={paymentInfo.creditCardModalOpen}
				handleOpen={handleOpenCreditCardModal}
			/>
			<PixModal
				handleOpen={handleOpenPixSuccessModal}
				open={paymentInfo.pixModalOpen}
				info={paymentInfo.pixInfo}
			/>
		</Form>
	);
}
