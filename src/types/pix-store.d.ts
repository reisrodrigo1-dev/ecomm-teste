interface PaymentStore {
	isPixModalOpen: boolean;
	isCreditCardModalOpen: boolean;
	handleModalOpen: () => void;
	setPixInfo: (data: OpenPixResponse) => void;
	resetPixInfo: () => void;
	creditCardInfo?: {
		OrderId: number;
		
	};
	pixInfo?: {
		OrderId: OpenPixResponse["OrderId"];
		PaymentLink: OpenPixResponse["PaymentLink"];
		QrCodeImage: OpenPixResponse["QrCodeImage"];
		ExpiresDate: OpenPixResponse["ExpiresDate"];
	};
}
