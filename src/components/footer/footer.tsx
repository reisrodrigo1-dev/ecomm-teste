import { ajuda, atendimento, contato, sobre } from "@/data/infos/infos";
import { SocialLinks } from "@/data/social-links/social-links";
import {
	FacebookLogo,
	InstagramLogo,
	TwitterLogo,
	YoutubeLogo,
} from "@phosphor-icons/react/dist/ssr";
import { Separator } from "@radix-ui/react-separator";
import Image from "next/image";
import Link from "next/link";
import { Logo } from "../../../public/logo";
import { RaSeal } from "../special/ra-seal";
import { InfoColumn } from "./info-column";

const Footer = () => {
	return (
		<footer className="col flex items-center justify-center bg-footer text-white">
			<div className="col contain max-w- py-10">
				<section className="flex w-full justify-between">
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
					<InfoColumn
						infos={sobre}
						title="Sobre o MeuCurso"
						titleLink="/"
					/>
					<div className="col justify-between">
						<InfoColumn
							infos={atendimento}
							title="Atendimento Presencial"
							titleLink=""
							className="gap-1 [&_h]"
						/>
						<InfoColumn
							infos={contato}
							title="Contato"
							titleLink=""
							className="gap-1"
						/>
					</div>
					<div className="col justify-between">
						<InfoColumn
							infos={ajuda}
							title="Ajuda"
							titleLink="/central-de-ajuda"
						/>
						<RaSeal />
					</div>
				</section>
				<hr className="my-10 w-full border-white border-t-2" />
				<section className="flex items-end justify-between text-xs">
					<span className="col items-center gap-5">
						<div className="flex gap-5">
							<Link href="/politica-de-privacidade">
								Política de privacidade
							</Link>
							<Link href="/termos-de-uso">Termos de Uso</Link>
						</div>
					</span>
					<span className=" text-end">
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
