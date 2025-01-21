import { contato, sobre } from "@/data/infos/infos";
import { Separator } from "@radix-ui/react-separator";
import Image from "next/image";
import Link from "next/link";
import { InfoColumn } from "./info-column";

const Footer = () => {
	return (
		<footer className="col justify-center bg-[#222935] p-20 text-white">
			<section className="flex justify-evenly">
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
			<hr className="my-10 w-full" />
			<section className="flex justify-between text-xs">
				<span>teste</span>
				<span className=" text-end">
					© {new Date().getFullYear()} Meucurso. Todos os direitos reservados.
					MeuCurso Inteligência e Tecnologia Educacional Ltda - CNPJ:
					30.976.221/0001-60 <br /> Rua Luis Coelho, 340 - Loja Terrea CONJ 31 A
					42 62 - CEP 01.309-000 - São Paulo - SP
				</span>
			</section>
		</footer>
	);
};

export { Footer };
