import { create } from "zustand";

const useModal = create<ModalStore>((set, get) => ({
	isSearchBarOpen: false,
	isLoginModalOpen: false,
	isRegisterModalOpen: false,
	isAddressModalOpen: false,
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
	handleAddressModalOpen: () =>
		set({ isAddressModalOpen: !get().isAddressModalOpen }),
	handleSearchBarOpen: () => set({ isSearchBarOpen: !get().isSearchBarOpen }),
}));

export { useModal };
