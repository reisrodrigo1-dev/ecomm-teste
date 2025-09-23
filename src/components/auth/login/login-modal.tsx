"use client";
import { LoginForm } from "@/components/auth/login/login-form";
import { Button } from "@/components/ui/button";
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
import { LINKS } from "@/constants/config";
import Link from "next/link";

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
					<div className="col">
						<Button
							variant={"ghost"}
							onClick={handleRegisterModalOpen}
						>
							Não tem uma conta?{" "}
							<strong className="underline">Crie uma agora!</strong>
						</Button>
						<Button
							asChild
							variant={"ghost"}
						>
							<Link href={LINKS.resetPassword}>
								Esqueceu a senha?
								<strong className="text-accent-primary underline">
									Resetar senha!
								</strong>
							</Link>
						</Button>
					</div>
				</DialogContent>
			</DialogPortal>
		</Dialog>
	);
};

export { LoginModal };
