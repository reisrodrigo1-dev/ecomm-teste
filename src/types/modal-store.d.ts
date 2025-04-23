interface ModalStore {
	isLoginModalOpen: boolean;
	isRegisterModalOpen: boolean;
	isSearchBarOpen: boolean;
	isAddressModalOpen: boolean;
	handleAddressModalOpen: VoidFunction;
	handleLoginModalOpen: VoidFunction;
	handleRegisterModalOpen: VoidFunction;
	handleSearchBarOpen: VoidFunction;
}
