"use client";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { FrontendType } from "@/constants/categories-data";
import { ArrowLeft, CheckCircle } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

type DataRequest = OpenPixResponse & { frontendType: FrontendType };

interface FreeModalProps {
	open: boolean;
	handleOpen: () => void;
	info: DataRequest;
}

const FreeSuccessModal = ({ info, open, handleOpen }: FreeModalProps) => {
	const { ExpiresDate, OrderId, PaymentLink, QrCodeImage } = info;

	const REDIRECT_URL =
		info.frontendType === FrontendType.VEST
			? "http://aluno.fadeg.com.br/StudyRoute/Index/"
			: "https://aluno.meucurso.com.br/StudyRoute/Index/";

	return (
		<Dialog
			onOpenChange={handleOpen}
			open={open}
		>
			<DialogContent className="col w-full items-center justify-center sm:max-w-xl">
				<DialogHeader>
					<DialogTitle className="flex items-center justify-center gap-5">
						<CheckCircle
							weight="fill"
							color="green"
							size={32}
						/>
						<p>Compra finalizada com sucesso!</p>
					</DialogTitle>
					<DialogDescription className="flex justify-center gap-5">
						Número do pedido:
						<strong>#{OrderId}</strong>
					</DialogDescription>
				</DialogHeader>
				<DialogFooter className="">
					<Link
						href={"/"}
						className="flex w-max items-center gap-5 rounded-lg bg-background px-5 py-2 transition-all duration-200 hover:brightness-90"
					>
						<ArrowLeft size={24} />
						Voltar para a tela inicial
					</Link>

					<Button
						variant={"mc"}
						asChild
					>
						<Link
							className="flex w-max items-center gap-5 rounded-lg px-5 py-2 transition-all duration-200 hover:brightness-90"
							href={REDIRECT_URL}
						>
							Acesse sua conta clicando aqui!
						</Link>
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
};

export { FreeSuccessModal, type FreeModalProps };
