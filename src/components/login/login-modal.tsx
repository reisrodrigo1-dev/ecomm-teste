"use client";
import { useModal } from "@/context/modal-context";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogPortal,
	DialogTitle,
} from "../ui/dialog";

const LoginModal = () => {
	const { handleOpenLoginModal, isLoginModalOpen } = useModal();

	return (
		<Dialog
			onOpenChange={handleOpenLoginModal}
			open={isLoginModalOpen}
		>
			<DialogPortal>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>teste</DialogTitle>
						<DialogDescription>asdsa</DialogDescription>
					</DialogHeader>
					Login
				</DialogContent>
			</DialogPortal>
		</Dialog>
	);
};

export { LoginModal };
