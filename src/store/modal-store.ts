import { create } from "zustand";

const useModal = create<ModalStore>((set, get) => ({
	isLoginModalOpen: false,
	isRegisterModalOpen: false,
	handleLoginModalOpen: () =>
		set({ isLoginModalOpen: !get().isLoginModalOpen }),
	handleRegisterModalOpen: () =>
		set({ isRegisterModalOpen: !get().isRegisterModalOpen }),
}));

export { useModal };
