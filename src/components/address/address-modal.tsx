"use client";

import { AddressForm } from "@/components/address/address-form";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogPortal,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { useModal } from "@/store/modal-store";
import type { ReactNode } from "react";

interface AddressModalProps {
	children: ReactNode;
}

const AddressModal = () => {
	const { isAddressModalOpen, handleAddressModalOpen } = useModal();
	return (
		<Dialog
			open={isAddressModalOpen}
			onOpenChange={handleAddressModalOpen}
		>
			<DialogPortal>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Adicione um novo endereço</DialogTitle>
						<DialogDescription>
							Escolha um endereço de cobrança para o cartão ou boleto.
						</DialogDescription>
					</DialogHeader>

					<AddressForm />
				</DialogContent>
			</DialogPortal>
		</Dialog>
	);
};

export { AddressModal, type AddressModalProps };
