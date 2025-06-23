import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

const MEU_CURSO_LOGO = "/logos/meu_curso.webp";

interface LogoProps {
	className?: string;
	invert?: boolean;
}

const Logo = ({ className, invert }: LogoProps) => {
	return (
		<Link href={"/"}>
			<Image
				alt="MeuCurso Logo"
				className={cn(className, invert && "dark:invert")}
				src={MEU_CURSO_LOGO}
				width={190}
				height={53}
			/>
		</Link>
	);
};

export { Logo };
