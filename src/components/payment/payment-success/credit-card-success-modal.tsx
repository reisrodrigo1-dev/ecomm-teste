import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { ArrowLeft, CheckCircle } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

interface CreditCardSuccessModalProps {
	info: { OrderId?: number };
	handleOpen: VoidFunction;
	open: boolean;
}

const BIPE_URL = "https://aluno.meucurso.com.br/StudyRoute/Index/";

const CreditCardSuccessModal = ({
	info: { OrderId },
	handleOpen,
	open,
}: CreditCardSuccessModalProps) => {
	return (
		<Dialog
			onOpenChange={handleOpen}
			open={open}
		>
			<DialogContent className="col items-center justify-center">
				<DialogHeader>
					<DialogTitle className="flex items-center justify-center gap-5">
						<CheckCircle
							weight="fill"
							color="green"
							size={32}
						/>
						<p>Compra finalizada com sucesso!</p>
					</DialogTitle>
				</DialogHeader>
				<div className="col items-center justify-center py-20">
					<h2 className="text-nowrap text-3xl">
						Número do pedido: <strong>#{OrderId}</strong>
					</h2>
					<div>
						Acesse sua rota clicando{" "}
						<Link
							href={BIPE_URL}
							target="_blank"
							className="text-green-600 underline"
						>
							Aqui
						</Link>
					</div>
				</div>

				<DialogFooter className="col gap-5 sm:flex-col">
					<Link href={"/"} className="flex w-max items-center gap-5 rounded-lg bg-background px-5 py-2 text-lg transition-all duration-200 hover:brightness-90">
						<ArrowLeft size={24} />
						Voltar para a tela inicial
					</Link>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
};

export { CreditCardSuccessModal, type CreditCardSuccessModalProps };
