import { AccordionMarkdown } from "@/components/accordion/accordion-markdown";
import { ProductCarouselRender } from "@/components/product/carousel/product-carousel-render";
import { Button } from "@/components/ui/button";
import { CategoryIds } from "@/constants/categories-data";
import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Mentoria de Recursos - Cursos Jurídicos",
	description:
		"Descubra nossa seleção completa de cursos jurídicos. Pós-Graduação, OAB 1ª e 2ª Fase, Concursos Públicos e Atualizações.",
};

const categories = [
	{
		name: "Mentoria de Recursos OAB 2ª Fase",
		urlKey: "oab-2-fase-mentoria-de-recurso",
		categoryId: 194,
	},
];

const faqData = [
	{
		title: "Como funciona a mentoria de recursos?",
		content: "Nossa mentoria oferece acompanhamento personalizado com profissionais experientes, materiais atualizados e estratégias comprovadas para sua aprovação.",
	},
	{
		title: "Quais áreas do direito são cobertas?",
		content:
			"Atendemos todas as principais áreas: Direito Civil, Penal, Trabalhista, Tributário, Constitucional, Administrativo e Processual.",
	},
	{
		title: "Posso combinar diferentes cursos?",
		content:
			"Sim, você pode montar seu plano de estudos personalizado combinando diferentes cursos e mentorias conforme suas necessidades.",
	},
	{
		title: "Como funciona o suporte aos alunos?",
		content:
			"Oferecemos suporte completo com tutores especializados, grupos de estudo e acompanhamento individual do seu progresso.",
	},
];

export default function MentoriaPage() {
	return (
		<div
			className="col w-full items-center relative"
			style={{
				backgroundColor: "#121212",
				scrollBehavior: "smooth",
				scrollPaddingTop: "100px" // Compensa header mobile
			}}
		>
			<h1 className="sr-only">
				Mentoria de Recursos - Cursos Jurídicos
			</h1>

			{/* Seção de Destaque da Mentoria */}
			<div className="w-full py-8 px-4 mb-8" style={{ backgroundColor: "#C8102E" }}>
				<div className="max-w-4xl mx-auto text-center">
				

					<h2 className="text-2xl md:text-4xl font-bold text-white mb-4 leading-tight">
						Mentoria Especializada para Recursos da 2ª Fase OAB
					</h2>

					<p className="text-lg md:text-xl text-white mb-6 leading-relaxed" style={{ opacity: 0.95 }}>
						Se você está se preparando para elaborar seu recurso, sabe que este momento é DECISIVO para sua aprovação.
						Não espere até a última hora - garanta sua vaga AGORA!
					</p>

					<div className="grid md:grid-cols-2 gap-6 mb-6">
						<div className="bg-white rounded-xl p-6 shadow-lg" style={{ borderTop: "4px solid #8B1538" }}>
							<h3 className="text-xl font-bold mb-3" style={{ color: "#C8102E" }}>🎯 Por que escolher nossa Mentoria?</h3>
							<ul className="text-left space-y-2" style={{ color: "#1A1A1A" }}>
								<li>• Sessão individual 100% personalizada</li>
								<li>• Análise técnica e estratégica detalhada</li>
								<li>• Mentores especializados por área</li>
								<li>• Revisão completa do seu recurso</li>
								<li>• Plataforma exclusiva gratuita</li>
							</ul>
						</div>

						<div className="bg-white rounded-xl p-6 shadow-lg" style={{ borderTop: "4px solid #8B1538" }}>
							<h3 className="text-xl font-bold mb-3" style={{ color: "#C8102E" }}>📅 Período de Inscrição</h3>
							<div className="text-2xl font-bold mb-2" style={{ color: "#C8102E" }}>
								11/11 A 14/11
							</div>
							<p className="font-semibold" style={{ color: "#1A1A1A" }}>Até às 18h do dia 14/11</p>
							<div className="mt-3 text-white px-3 py-1 rounded text-sm font-bold animate-pulse" style={{ backgroundColor: "#8B1538" }}>
								⚠️ VAGAS ESGOTANDO RÁPIDO!
							</div>
						</div>
					</div>

					<div className="text-white px-6 py-3 rounded-lg font-bold text-lg" style={{ backgroundColor: "#8B1538" }}>
						 NÃO DEIXE SUA APROVAÇÃO PARA DEPOIS! AGORA É A HORA!
					</div>
				</div>
			</div>

			{/* Botão de Recurso Gratuito */}
			<div className="w-full flex justify-center py-8 px-4">
				<Button
					asChild
					className="text-white font-bold py-6 px-12 rounded-full text-xl md:text-2xl shadow-2xl transform hover:scale-105 transition-all duration-300"
					style={{ 
						backgroundColor: "#C8102E",
						border: "3px solid #8B1538"
					}}
				>
					<a
						href="https://aluno.meucurso.com.br/"
						target="_blank"
						rel="noopener noreferrer"
						className="flex items-center gap-3"
					>
						 RECURSO GRATUTO - CLIQUE AQUI
					</a>
				</Button>
			</div>

			<div className="wrapper col max-w-7xl items-center gap-12 md:gap-20 px-4 md:p-5">
				{/* Carousels para cada categoria */}
				<div
					id="produtos"
					className="w-full"
				>
				
				</div>
				{categories.map((cat) => (
					<div
						key={cat.urlKey}
						className="w-full"
					>
						<h2 className="text-xl md:text-2xl font-bold text-white mb-3 md:mb-4 text-center">
							{cat.name}
						</h2>
						<ProductCarouselRender
							categoryUrlKey={cat.urlKey}
							category={cat.categoryId}
						/>
					</div>
				))}
			</div>

			{/* Seção de FAQ com fundo escuro */}
			<div className="w-full py-12 md:py-16" style={{ backgroundColor: "#1A1A1A" }}>
				<div className="w-full flex flex-col items-center px-4">
					<h2 className="text-2xl md:text-3xl font-bold text-white mb-8 text-center">
						Perguntas Frequentes
					</h2>
					<div className="w-full max-w-4xl">
						<AccordionMarkdown
							className="w-full text-white"
							items={faqData}
						/>
					</div>
				</div>
			</div>
		</div>
	);
}
