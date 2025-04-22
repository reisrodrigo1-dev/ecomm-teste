import { AddressForm } from "@/components/address/address-form";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import type { ReactNode } from "react";

interface AddressModalProps {
	children: ReactNode;
}

const AddressModal = ({ children }: AddressModalProps) => {
	return (
		<Dialog>
			<DialogTrigger asChild>{children}</DialogTrigger>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Adicione um novo endereço</DialogTitle>
					<DialogDescription>
						Escolha um endereço de cobrança para o cartão ou boleto.
					</DialogDescription>
				</DialogHeader>

				<AddressForm />
			</DialogContent>
		</Dialog>
	);
};

export { AddressModal, type AddressModalProps };
