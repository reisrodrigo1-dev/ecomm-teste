import { CreditCardSuccessModal } from "@/components/payment/payment-success/credit-card-success-modal";
import { PixSuccessModal } from "@/components/payment/payment-success/pix-success-modal";

interface PaymentSuccessModalProps {
	type: PaymentType;
	open: boolean;
	data: OpenPixResponse;
	handleOpen: VoidFunction;
}

const PaymentSuccessModal = ({
	type,
	data,
	open,
	handleOpen,
}: PaymentSuccessModalProps) => {
	switch (type) {
		case "pix":
			return (
				<PixSuccessModal
					open={open}
					info={data}
					handleOpen={handleOpen}
				/>
			);

		case "card":
			return (
				<CreditCardSuccessModal
					info={data}
					open={open}
					handleOpen={handleOpen}
				/>
			);

		default:
			return;
	}
};

export { PaymentSuccessModal, type PaymentSuccessModalProps };
