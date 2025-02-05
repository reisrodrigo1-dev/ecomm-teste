import type { ReactNode } from "react";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "../ui/dialog";

interface ModalProps {
	trigger?: ReactNode;
	title: string;
	description: string;
	children: ReactNode;
}

const Modal = ({ trigger, description, title, children }: ModalProps) => {
	return (
		<Dialog modal>
			<DialogTrigger asChild >{trigger}</DialogTrigger>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>{title}</DialogTitle>
					<DialogDescription>{description}</DialogDescription>
				</DialogHeader>
				{children}
			</DialogContent>
		</Dialog>
	);
};

export { Modal, type ModalProps };
