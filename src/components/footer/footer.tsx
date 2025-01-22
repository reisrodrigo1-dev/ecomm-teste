import { ajuda, contato, sobre } from "@/data/infos/infos";
import { Separator } from "@radix-ui/react-separator";
import Image from "next/image";
import Link from "next/link";
import { Logo } from "../../../public/logo";
import { InfoColumn } from "./info-column";

const Footer = () => {
	return (
		<footer className="col flex items-center justify-center bg-footer text-white">
			<div className="col contain max-w-screen-normal py-10">
				<section className="flex w-full justify-evenly">
					<InfoColumn
						infos={ajuda}
						title="Ajuda"
						titleLink="/central-de-ajuda"
					/>
					<InfoColumn
						infos={sobre}
						title="Sobre o MeuCurso"
						titleLink="/"
					/>
					<InfoColumn
						infos={contato}
						title="Atendimento"
						titleLink=""
					/>
				</section>
				<hr className="my-10 w-full border-white border-t-2" />
				<section className="flex items-end justify-between text-xs">
					<span className="col gap-5 items-center">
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
