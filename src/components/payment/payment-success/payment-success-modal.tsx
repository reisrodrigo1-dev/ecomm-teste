"use client";
import { CreditCardSuccessModal } from "@/components/payment/payment-success/credit-card-success-modal";
import { FreeSuccessModal } from "@/components/payment/payment-success/free-success-modal";
import { PixSuccessModal } from "@/components/payment/payment-success/pix-success-modal";
import { useCart } from "@/store/cart-store";
import { useSuccessCheckoutModal } from "@/store/success-payment-store";
import { useRouter } from "next/navigation";

const PaymentSuccessModal = () => {
	const { resetCart } = useCart();
	const { push } = useRouter();
	const { type, data, handleIsModalOpen, isModalOpen } =
		useSuccessCheckoutModal();

	const handleOpen = () => {
		resetCart();
		push("/");
		handleIsModalOpen();
		return;
	};

	switch (type) {
		case "pix":
			return (
				<PixSuccessModal
					open={isModalOpen}
					info={{ ...data }}
					handleOpen={handleOpen}
				/>
			);

		case "card":
			return (
				<CreditCardSuccessModal
					info={data}
					open={isModalOpen}
					handleOpen={handleOpen}
				/>
			);
		case "free":
			return (
				<FreeSuccessModal
					info={data}
					open={isModalOpen}
					handleOpen={handleOpen}
				/>
			);

		default:
			return;
	}
};

export { PaymentSuccessModal };
