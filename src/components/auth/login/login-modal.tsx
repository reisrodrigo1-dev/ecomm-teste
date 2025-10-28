"use client";
import { LoginForm } from "@/components/auth/login/login-form";
import { Button } from "@/components/ui/button";
import { LINKS } from "@/constants/config";
import { useModal } from "@/store/modal-store";
import Link from "next/link";
import type { ReactNode } from "react";
import { useState } from "react";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogPortal,
	DialogTitle,
	DialogTrigger,
} from "../../ui/dialog";

const LoginModal = ({ children }: { children?: ReactNode }) => {
	const { isLoginModalOpen, handleLoginModalOpen, handleRegisterModalOpen } =
		useModal();
	const [isLoggingIn, setIsLoggingIn] = useState(false);

	const handleOpenChange = (open: boolean) => {
		if (!open && isLoggingIn) return;
		handleLoginModalOpen();
	};

	return (
		<Dialog
			open={isLoginModalOpen}
			onOpenChange={handleOpenChange}
		>
			{children && <DialogTrigger asChild>{children}</DialogTrigger>}
			<DialogPortal>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Bem vindo ao MeuCurso</DialogTitle>
						<DialogDescription>Entre com sua conta!</DialogDescription>
					</DialogHeader>
					<LoginForm
						onLoginStart={() => setIsLoggingIn(true)}
						onLoginEnd={() => setIsLoggingIn(false)}
					/>
					<div className="col">
						<Button
							variant={"ghost"}
							onClick={handleRegisterModalOpen}
							disabled={isLoggingIn}
						>
							Não tem uma conta?{" "}
							<strong className="underline">Crie uma agora!</strong>
						</Button>
						<Button
							asChild
							variant={"ghost"}
							disabled={isLoggingIn}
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
