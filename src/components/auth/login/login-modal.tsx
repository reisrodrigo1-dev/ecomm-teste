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
import { Button } from "@/components/ui/button";

const LoginModal = ({ children }: { children?: ReactNode }) => {
	const { isLoginModalOpen, handleLoginModalOpen, handleRegisterModalOpen } =
		useModal();
	return (
		<Dialog
			open={isLoginModalOpen}
			onOpenChange={handleLoginModalOpen}
		>
			{children && <DialogTrigger asChild>{children}</DialogTrigger>}
			<DialogPortal>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Bem vindo ao MeuCurso</DialogTitle>
						<DialogDescription>Entre com sua conta!</DialogDescription>
					</DialogHeader>
					<LoginForm />
					<Button
						variant={"ghost"}
						onClick={handleRegisterModalOpen}
					>
						Não tem uma conta?{" "}
						<strong className="underline">Crie uma agora!</strong>
					</Button>
				</DialogContent>
			</DialogPortal>
		</Dialog>
	);
};

export { LoginModal };
