import { AspectRatio } from "@/components/ui/aspect-ratio";
import Image from "next/image";

const MEU_CURSO_LOGO = "/logos/meu_curso.webp";

const Logo = ({ className }: { className?: string }) => {
	return (
		<AspectRatio ratio={21 / 9}>
			<Image
				alt="MeuCurso Logo"
				className={className ?? ""}
				src={MEU_CURSO_LOGO}
				fill
			/>
		</AspectRatio>
	);
};

export { Logo };
