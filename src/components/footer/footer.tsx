import {
	about,
	contacstArray,
	help,
	onlineAttendantArray,
	presencialAttendantArray,
} from "@/constants/help-data";
import data from '@/constants/nav-constants.json'
import { SocialLinks } from "@/constants/social-links";
import {
	FacebookLogo,
	InstagramLogo,
	TwitterLogo,
	YoutubeLogo,
} from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { Logo } from "../../../public/logo";
import { FooterInfoColumn } from "./footer-info-column";

const Footer = () => {
	return (
		<footer className="col items-center bg-footer text-white">
			<div className="col contain max-w- py-10">
				<section className="col w-full justify-between gap-20 sm:flex-row md:gap-0">
					<div className="col items-center">
						<Link href={"/"}>
							<Logo
								height={0}
								width={200}
								className="grayscale invert"
							/>
						</Link>
						<div className="flex w-full items-center justify-evenly">
							<Link
								target="_blank"
								href={SocialLinks.INSTAGRAM}
							>
								<InstagramLogo
									size={24}
									className="hover:brightness-75"
								/>
							</Link>
							<Link
								target="_blank"
								href={SocialLinks.FACEBOOK}
							>
								<FacebookLogo
									size={24}
									className="hover:brightness-75"
								/>
							</Link>
							<Link
								target="_blank"
								href={SocialLinks.TWITTER}
							>
								<TwitterLogo
									size={24}
									className="hover:brightness-75"
								/>
							</Link>
							<Link
								target="_blank"
								href={SocialLinks.YOUTUBE}
							>
								<YoutubeLogo
									size={24}
									className="hover:brightness-75"
								/>
							</Link>
						</div>
					</div>
					<FooterInfoColumn
						infos={about}
						title="Sobre o MeuCurso"
						titleLink="/"
					/>
					<div className="col justify-between">
						<FooterInfoColumn
							infos={presencialAttendantArray}
							title="Atendimento Presencial"
							className="gap-1 [&_h]"
						/>
						<FooterInfoColumn
							infos={onlineAttendantArray}
							title="Atendimento Online"
							className="gap-1 [&_h]"
						/>
					</div>
					<div className="col justify-between gap-4">
						<FooterInfoColumn
							infos={help}
							title="Ajuda"
							titleLink={data.HELP_CENTER.LINK}
						/>
						<FooterInfoColumn
							infos={contacstArray}
							title="Contato"
							className="gap-1"
						/>
						{/* <RaSeal /> */}
					</div>
				</section>
				<hr className="my-5 w-full border-white border-t-2 sm:my-10" />
				<section className="col flex-col-reverse items-center justify-between gap-10 text-xs sm:flex-row sm:items-end sm:gap-0">
					<div className="flex gap-5 text-center">
						<Link href="/politica-de-privacidade">
							Política de privacidade
						</Link>
						<Link href="/termos-de-uso">Termos de Uso</Link>
					</div>

					<span className="text-center sm:text-end">
						© {new Date().getFullYear()} Meucurso. Todos os direitos reservados.
						MeuCurso Inteligência e Tecnologia Educacional Ltda - CNPJ:
						30.976.221/0001-60 <br /> Rua Luis Coelho, 340 - Loja Terrea CONJ 31
						A 42 62 - CEP 01.309-000 - São Paulo - SP
					</span>
				</section>
			</div>
		</footer>
	);
};

export { Footer };
