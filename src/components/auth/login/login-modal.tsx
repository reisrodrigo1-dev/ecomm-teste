"use client";
import { LoginForm } from "@/components/auth/login/login-form";
import { useModal } from "@/store/modal-store";
import type { ReactNode } from "react";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogPortal,
	DialogTitle,
	DialogTrigger,
} from "../../ui/dialog";

const LoginModal = ({ children }: { children: ReactNode }) => {
	const { isLoginModalOpen, handleLoginModalOpen } = useModal();

	return (
		<Dialog
			open={isLoginModalOpen}
			onOpenChange={handleLoginModalOpen}
		>
			<DialogTrigger asChild>{children}</DialogTrigger>
			<DialogPortal>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Bem vindo ao MeuCurso</DialogTitle>
						<DialogDescription>Entre com sua conta!</DialogDescription>
					</DialogHeader>
					<div className="p-2">
						<LoginForm />
					</div>
				</DialogContent>
			</DialogPortal>
		</Dialog>
	);
};

export { LoginModal };
