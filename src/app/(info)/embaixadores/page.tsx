import { AmbassorCard } from "@/components/ambassor/ambassor-card";
import { ambassorList, regions } from "@/constants/ambassors-data";
import type { Metadata } from "next";
import Image from "next/image";

export const dynamic = "force-static";

export const metadata: Metadata = {
	title: "Embaixadores",
	description:
		"Precisando de um suporte para entender um pouco mais sobre os nossos cursos? Alguém que represente o MeuCurso em sua cidade e esteja preparado para lhe ajudar na sua rota de sucesso? Ou quem sabe aquele “cupom” de desconto especial?",
};

export default async function EmbaixadoresPage() {
	return (
		<div className="wrapper mb-20 w-full even:bg-neutral-800">
			<div className="flex">
				<div className="col gap-5">
					<h1 className="text-center font-bold text-4xl text-accent-primary sm:text-5xl md:text-start md:text-6xl">
						Embaixadores / Consultores
					</h1>
					<h2 className="col max-w-[950px] gap-8 text-justify">
						<p>
							Precisando de um suporte para entender um pouco mais sobre os
							nossos cursos? Alguém que represente o MeuCurso em sua cidade e
							esteja preparado para lhe ajudar na sua rota de sucesso? Ou quem
							sabe aquele “cupom” de desconto especial?
						</p>
						<p>
							Aqui temos os Embaixadores MeuCurso, que fazem parte do nosso time
							representando a nossa missão e valor em cada região desse País e
							estão preparados para dar suporte em toda a sua rota de estudo.
						</p>
						<p>
							Localize o Embaixador na sua cidade na lista abaixo, entre em
							contato por meio dos canais disponibilizados (whatsApp e redes
							sociais do embaixador), tire suas dúvidas, receba o cupom de
							desconto especial, finalize a sua matricula em nosso site e
							pronto!
						</p>
					</h2>
				</div>
			</div>

			{ambassorList.map((region) => (
				<div
					key={region.regionId}
					className="col mt-10 gap-20 divide-y-2 divide-accent-primary md:mt-20"
				>
					<div className="flex items-center gap-6 pb-3">
						<Image
							alt="bandeira do brasil"
							width={50}
							height={50}
							src={"/brasil_map.png"}
						/>
						<h2 className="font-bold text-4xl text-accent-foreground/80">
							{region.regionId !== regions.consultores && "Região"}{" "}
							{region.regionName}
						</h2>
					</div>
					<div className="flex w-full flex-wrap justify-center gap-10">
						{region.ambassors.map((ambassor) => (
							<AmbassorCard
								key={ambassor.ambassorId}
								infos={{ ...ambassor }}
							/>
						))}
					</div>
				</div>
			))}
		</div>
	);
}
