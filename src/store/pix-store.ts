import { create } from "zustand";

const usePix = create<PixStore>()((set, get) => ({
	info: {
		ExpiresDate: "",
		OrderId: 0,
		PaymentLink: "",
		QrCodeImage: "",
	},

	isModalOpen: false,

	setPixInfo: (data: OpenPixResponse) => {
		get().handleModalOpen();
		set({ info: { ...data } });
	},

	handleModalOpen: () => {
		if (get().isModalOpen) {
			get().resetPixInfo();
		}
		set({ isModalOpen: !get().isModalOpen });
	},

	resetPixInfo: () =>
		set({
			info: {
				ExpiresDate: "",
				OrderId: 0,
				PaymentLink: "",
				QrCodeImage: "",
			},
		}),
}));

export { usePix };
