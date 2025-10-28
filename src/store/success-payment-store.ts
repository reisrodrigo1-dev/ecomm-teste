import { FrontendType } from "@/constants/categories-data";
import { create } from "zustand";

type DataRequest = OpenPixResponse & { frontendType: FrontendType };

interface RequestModal {
	req?: DataRequest;
	type?: PaymentType;
}

interface SuccessPaymentInterface {
	type: PaymentType | null;
	isModalOpen: boolean;
	data: DataRequest;

	handleIsModalOpen: (data?: RequestModal) => void;
}

const dataDefault: DataRequest = {
	OrderId: 0,
	ExpiresDate: "",
	PaymentLink: "",
	QrCodeImage: "",
    frontendType: FrontendType.DEFAULT
};

const useSuccessCheckoutModal = create<SuccessPaymentInterface>()(
	(set, get) => ({
		type: null,
		isModalOpen: false,
		data: dataDefault,

		handleIsModalOpen: (data?: RequestModal) => {
			if (data?.req)
				return set({ data: data.req, isModalOpen: true, type: data?.type });

			return set({ isModalOpen: false, data: dataDefault, type: null });
		},
	}),
);

export { useSuccessCheckoutModal };
