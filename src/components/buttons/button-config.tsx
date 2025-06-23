"use client";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogPortal,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { UserConfig } from "@/components/user/user-config";
import { meuCursoLinks } from "@/constants/links";
import { GearIcon } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

const ButtonConfig = () => {
	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button
					variant="ghost"
					className="w-full p-0"
				>
					<div className="mx-2 flex w-full items-center justify-between gap-5">
						<GearIcon size={24} />
						<span className="text-xs">Configurações</span>
					</div>
				</Button>
			</DialogTrigger>
			<DialogPortal>
				<DialogContent>
					<DialogTitle>Configurações do Perfil</DialogTitle>
					<DialogDescription>
						Aqui você pode ver as informações da sua conta!
					</DialogDescription>
					<UserConfig />
					<DialogFooter>
						<Button
							asChild
							variant={"outline"}
							className="border-accent-primary text-accent-primary hover:text-accent-primary"
						>
							<Link
								target="_blank"
								href={meuCursoLinks.account}
							>
								Editar
							</Link>
						</Button>
						<Button
							variant={"mc"}
							className=""
							asChild
						>
							<DialogClose>Fechar</DialogClose>
						</Button>
					</DialogFooter>
				</DialogContent>
			</DialogPortal>
		</Dialog>
	);
};

export { ButtonConfig };
