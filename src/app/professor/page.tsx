import { ProfessorCard } from "@/components/teacher/professor-page/professor-card";
import { getProfessorList } from "@/services/service-professor";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "/Professor" };

export default async function ProfessorPage() {
	const professores = await getProfessorList();
	const sortedProfessores = professores.sort((a, b) =>
		a.Name.localeCompare(b.Name),
	);

	return (
		<div className="col wrapper">
			<section className="col items-center gap-10 py-20">
				<h1 className="font-bold text-5xl italic">
					<span className="text-red-900">/</span>
					Professor
				</h1>
				<h2 className="max-w-xl text-justify">
					Descubra uma maneira inovadora de acessar conteúdos exclusivos e
					cursos oferecidos pelos seus professores preferidos com apenas um
					clique! Explore <i>/Professor</i> para ter acesso a um universo de
					conhecimento único, proporcionando uma nova e aprimorada experiência
					ao acompanhar as valiosas orientações de seus mestres favoritos.
				</h2>
			</section>

			<section>
				<ul className="flex w-full flex-wrap justify-center gap-10 py-10">
					{sortedProfessores.map((item) => (
						<li
							key={item.Name}
							className="flex"
						>
							<ProfessorCard
								link={item.URL}
								img={item.BannerSmallURL}
								name={item.Name}
							/>
						</li>
					))}
				</ul>
			</section>
		</div>
	);
}
