interface ModalStore {
	isLoginModalOpen: boolean;
	isRegisterModalOpen: boolean;
	isSearchBarOpen: boolean;
	handleLoginModalOpen: VoidFunction;
	handleRegisterModalOpen: VoidFunction;
	handleSearchBarOpen: VoidFunction;
}
