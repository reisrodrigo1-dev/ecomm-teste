import { RegisterForm } from "@/components/auth/register/register-form";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogPortal,
	DialogTitle,
} from "@/components/ui/dialog";
import { useModal } from "@/store/modal-store";
import type { ReactNode } from "react";

interface RegisterModalProps {
	children?: ReactNode;
}

const RegisterModal = ({ children }: RegisterModalProps) => {
	const { handleRegisterModalOpen, isRegisterModalOpen, handleLoginModalOpen } =
		useModal();

	return (
		<Dialog
			open={isRegisterModalOpen}
			onOpenChange={handleRegisterModalOpen}
		>
			<DialogPortal>
				<DialogContent className="overflow-visible">
					<DialogHeader>
						<DialogTitle>Bem vindo ao MeuCurso</DialogTitle>
						<DialogDescription>Entre com sua conta!</DialogDescription>
					</DialogHeader>
					<RegisterForm />

					<Button
						variant={"ghost"}
						onClick={handleLoginModalOpen}
					>
						Já tenho uma conta.{" "}
						<strong className="underline">Entrar agora!</strong>
					</Button>
				</DialogContent>
			</DialogPortal>
		</Dialog>
	);
};

export { RegisterModal, type RegisterModalProps };
