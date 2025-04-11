import { create } from "zustand";

const useModal = create<ModalStore>((set, get) => ({
	isLoginModalOpen: false,
	isRegisterModalOpen: false,
	isSearchBarOpen: false,
	handleLoginModalOpen: () =>
		set({
			isLoginModalOpen: !get().isLoginModalOpen,
			isRegisterModalOpen: false,
		}),
	handleRegisterModalOpen: () =>
		set({
			isRegisterModalOpen: !get().isRegisterModalOpen,
			isLoginModalOpen: false,
		}),
	handleSearchBarOpen: () => set({ isSearchBarOpen: !get().isSearchBarOpen }),
}));

export { useModal };
