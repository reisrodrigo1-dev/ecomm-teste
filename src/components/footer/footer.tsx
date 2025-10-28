import { RaSeal } from "@/components/special/ra-seal";
import {
	aboutHelp,
	contacstArray,
	help,
	onlineAttendantArray,
	presencialAttendantArray,
} from "@/constants/help-data";
import data from "@/constants/nav-constants.json";
import Link from "next/link";
import { Logo } from "../../../public/logo";
import { FooterInfoColumn } from "./footer-info-column";
import { SocialLinks } from "@/components/special/social-links";

const Footer = () => {
	return (
		<footer className="col items-center bg-footer font-poppins text-white">
			<div className="col contain max-w- py-10">
				<section className="col w-full justify-between gap-20 sm:flex-row md:gap-0">
					<div className="col items-center justify-center gap-2">
						<Logo className="invert" />
						<div className="flex w-full items-center justify-evenly">
							<SocialLinks type="instagram" />
							<SocialLinks type="facebook" />
							<SocialLinks type="twitter" />
							<SocialLinks type="youtube" />
						</div>
						<RaSeal />
					</div>
					<FooterInfoColumn
						infos={aboutHelp}
						title="Sobre o MeuCurso"
						titleLink="/"
					/>
					<div className="col justify-between">
						<FooterInfoColumn
							infos={presencialAttendantArray}
							title="Atendimento Presencial"
							className="gap-1 whitespace-pre-wrap [&_h]"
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
					</div>
				</section>
				<hr className="bg my-5 w-full border-white/70 sm:my-10" />
				<section className="col flex-col-reverse items-center justify-between gap-10 text-xs sm:flex-row sm:items-end sm:gap-0">
					<div className="flex gap-5 text-center">
						<Link href="/politica-de-privacidade">Política de privacidade</Link>
						<Link href="/termos-de-uso">Termos de Uso</Link>
					</div>

					<span className="text-center sm:text-end">
						Rua Luis Coelho, 340 - Loja Terrea CONJ 31 A 42 62 - CEP 01.309-000
						- São Paulo - SP © {new Date().getFullYear()} Meucurso.
						<br />
						Todos os direitos reservados. MeuCurso Inteligência e Tecnologia
						Educacional Ltda - CNPJ: 30.976.221/0001-60
					</span>
				</section>
			</div>
		</footer>
	);
};

export { Footer };
