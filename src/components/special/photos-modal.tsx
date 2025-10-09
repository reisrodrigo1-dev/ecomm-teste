import { AspectRatio } from "@/components/ui/aspect-ratio";
import {
	Dialog,
	DialogContent,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import Image from "next/image";
import type { ReactNode } from "react";

interface PhotosModalProps {
	path: string;
	children: ReactNode;
	alt: string;
}

const PhotosModal = ({ path, children, alt }: PhotosModalProps) => {
	return (
		<Dialog>
			<DialogTrigger asChild>{children}</DialogTrigger>
			<DialogContent className="overflow-hidden border-1 p-0 sm:max-w-5xl">
				<DialogTitle className="sr-only">{alt}</DialogTitle>
				<AspectRatio ratio={16 / 9}>
					<Image
						src={path}
						fill
						alt={alt}
					/>
				</AspectRatio>
			</DialogContent>
		</Dialog>
	);
};

export { PhotosModal, type PhotosModalProps };
