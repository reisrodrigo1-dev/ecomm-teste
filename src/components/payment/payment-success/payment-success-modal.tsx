import { CreditCardSuccessModal } from "@/components/payment/payment-success/credit-card-success-modal";
import { PixSuccessModal } from "@/components/payment/payment-success/pix-success-modal";

interface PaymentSuccessModalProps {
	type: PaymentType;
	open: boolean;
	data: OpenPixResponse;
}

const PaymentSuccessModal = ({
	type,
	data,
	open,
}: PaymentSuccessModalProps) => {
	switch (type) {
		case "pix":
			return (
				<PixSuccessModal
					open={open}
					info={data}
					handleOpen={() => false}
				/>
			);

		case "card":
			return (
				<CreditCardSuccessModal
					info={data}
					open={open}
					handleOpen={() => false}
				/>
			);

		default:
			return;
	}
};

export { PaymentSuccessModal, type PaymentSuccessModalProps };
