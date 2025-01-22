import { cn } from "@/lib/utils";
import Image from "next/image";

const MEU_CURSO_LOGO = "/logos/meu_curso_logo.png";

const Logo = ({
	width,
	height,
	className,
}: { width: number; height: number; className?: string }) => {
	return (
		<Image
			alt="MeuCurso Logo"
			loading="eager"
			priority
			width={width}
			height={height}
			className={className ?? ""}
			src={MEU_CURSO_LOGO}
		/>
	);
};

export { Logo };
