interface PixStore {
	isModalOpen: boolean;
	handleModalOpen: () => void;
	setPixInfo: (data: OpenPixResponse) => void;
	resetPixInfo: () => void;
	info?: {
		OrderId: OpenPixResponse["OrderId"];
		PaymentLink: OpenPixResponse["PaymentLink"];
		QrCodeImage: OpenPixResponse["QrCodeImage"];
		ExpiresDate: OpenPixResponse["ExpiresDate"];
	};
}
