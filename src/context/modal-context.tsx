"use client";
import { type ReactNode, createContext, useContext, useState } from "react";

interface ModalContext {
	isLoginModalOpen: boolean;
	isCartModalOpen: boolean;
	handleOpenLoginModal: VoidFunction;
	handleOpenCartModal: VoidFunction;
}

interface Modal
	extends Pick<ModalContext, "isCartModalOpen" | "isLoginModalOpen"> {}

const initialValue: ModalContext = {
	isCartModalOpen: false,
	isLoginModalOpen: false,
	handleOpenLoginModal: () => {},
	handleOpenCartModal: () => {},
};

const Context = createContext<ModalContext>(initialValue);

const ModalContext = ({ children }: { children: ReactNode }) => {
	const [isModalOpen, setModalOpen] = useState<Modal>({
		isCartModalOpen: false,
		isLoginModalOpen: false,
	});

	const handleOpenLoginModal = () => {
		setModalOpen({
			...isModalOpen,
			isLoginModalOpen: !isModalOpen.isLoginModalOpen,
		});
	};

	const handleOpenCartModal = () => {
		setModalOpen({
			...isModalOpen,
			isCartModalOpen: !isModalOpen.isCartModalOpen,
		});
	};

	const { isCartModalOpen, isLoginModalOpen } = isModalOpen;

	return (
		<Context.Provider
			value={{
				handleOpenCartModal,
				handleOpenLoginModal,
				isCartModalOpen,
				isLoginModalOpen,
			}}
		>
			{children}
		</Context.Provider>
	);
};

const useModal = () => {
	return useContext(Context);
};

export { ModalContext, useModal };
