import { AspectRatio } from "@/components/ui/aspect-ratio";
import Image from "next/image";

const MEU_CURSO_LOGO = "/logos/meu_curso.webp";

const Logo = ({ className }: { className?: string }) => {
	return (
		<Image
			alt="MeuCurso Logo"
			className={className ?? ""}
			src={MEU_CURSO_LOGO}
			width={190}
			height={53}
		/>
	);
};

export { Logo };
