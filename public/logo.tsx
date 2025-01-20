import Image from "next/image";

const MEU_CURSO_LOGO = "/logos/meu_curso_logo.png";

const Logo = ({ width, height }: { width: number; height: number }) => {
	return (
		<Image
			alt="MeuCurso Logo"
			loading="eager"
			priority
			width={width}
			height={height}
			className="flex"
			src={MEU_CURSO_LOGO}
		/>
	);
};

export { Logo };
