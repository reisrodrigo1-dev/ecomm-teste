import { AccordionMarkdown } from "@/components/accordion/accordion-markdown";
import { Blog } from "@/components/blog/blog";
import { ProductCarouselRender } from "@/components/product/carousel/product-carousel-render";
import { Button } from "@/components/ui/button";
import { CategoryIds } from "@/constants/categories-data";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
	title: "Promoções de Novembro - Ofertas Especiais em Cursos Jurídicos",
	description:
		"Aproveite todo o mês de novembro com ofertas especiais em cursos preparatórios para OAB, Pós-Graduação e Concursos Públicos. Categorias Diamante, Ouro, Prata e Bronze com descontos exclusivos!",
};

// Função para calcular progresso da promoção de novembro
function getNovemberProgress() {
	const novemberStart = new Date("2025-11-01"); // Início de novembro
	const novemberEnd = new Date("2025-11-30"); // Final de novembro
	const now = new Date();

	// Se não estiver em novembro, retorna valores padrão
	if (now < novemberStart || now > novemberEnd) {
		return {
			tierName: "Diamante",
			tierIndex: 0,
			progressPercentage: 0,
			dayOfMonth: 1,
			totalDays: 30,
			weekProgress: 0,
		};
	}

	const diffTime = now.getTime() - novemberStart.getTime();
	const dayOfMonth = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;

	// Definir tier baseado nas semanas customizadas
	let weekNumber = 0;
	let weekProgress = 0;
	let dayInCurrentWeek = 0;
	let weekDays = 0;
	let progressPercentage = 0;

	if (dayOfMonth >= 1 && dayOfMonth <= 7) {
		// Semana DIAMANTE: Dias 1-7 (01 à 07/11)
		weekNumber = 0;
		dayInCurrentWeek = dayOfMonth;
		weekDays = 7;
		progressPercentage = (dayOfMonth / 30) * 100;
	} else if (dayOfMonth >= 8 && dayOfMonth <= 14) {
		// Semana OURO: Dias 8-14 (08 à 14/11)
		weekNumber = 1;
		dayInCurrentWeek = dayOfMonth - 7;
		weekDays = 7;
		progressPercentage = (dayOfMonth / 30) * 100;
	} else if (dayOfMonth >= 15 && dayOfMonth <= 21) {
		// Semana PRATA: Dias 15-21 (15 à 21/11)
		weekNumber = 2;
		dayInCurrentWeek = dayOfMonth - 14;
		weekDays = 7;
		progressPercentage = (dayOfMonth / 30) * 100;
	} else if (dayOfMonth >= 22 && dayOfMonth <= 30) {
		// Semana BRONZE: Dias 22-30 (22 à 30/11)
		weekNumber = 3;
		dayInCurrentWeek = dayOfMonth - 21;
		weekDays = 9;
		progressPercentage = (dayOfMonth / 30) * 100;
	}

	// Calcular progresso dentro da semana atual (0-100%)
	weekProgress = Math.min((dayInCurrentWeek / weekDays) * 100, 100);

	// Garantir que o progresso total não ultrapasse 100%
	progressPercentage = Math.min(progressPercentage, 100);

	const tiers = [
		{
			name: "Diamante",
			color: "from-cyan-400 to-blue-500",
			bgColor: "bg-cyan-500",
			icon: "💎",
			image: "/icons/diamante.png",
		},
		{
			name: "Ouro",
			color: "from-yellow-400 to-orange-500",
			bgColor: "bg-yellow-500",
			icon: "🥇",
			image: "/icons/ouro.png",
		},
		{
			name: "Prata",
			color: "from-gray-300 to-gray-500",
			bgColor: "bg-gray-400",
			icon: "🥈",
			image: "/icons/prata.png",
		},
		{
			name: "Bronze",
			color: "from-orange-400 to-red-600",
			bgColor: "bg-orange-600",
			icon: "🥉",
			image: "/icons/bron.png",
		},
	];

	return {
		tierName: tiers[weekNumber].name,
		tierIndex: weekNumber,
		progressPercentage,
		dayOfMonth: Math.min(dayOfMonth, 30),
		totalDays: 30,
		currentTier: tiers[weekNumber],
		allTiers: tiers,
		weekProgress,
	};
}

const categories = [
	{
		name: "Pós-Graduação",
		urlKey: "Pos-Graduacao",
		categoryId: CategoryIds.POS,
	},
	{ name: "OAB 1ª Fase", urlKey: "OAB-1-Fase", categoryId: CategoryIds.OAB },
	{ name: "OAB 2ª Fase", urlKey: "OAB-2-Fase", categoryId: CategoryIds.OAB_2 },
	{
		name: "Concursos Públicos",
		urlKey: "Concursos-Publicos",
		categoryId: CategoryIds.CONT,
	},
	{
		name: "Atualizações e Práticas",
		urlKey: "atualizacao-e-pratica",
		categoryId: CategoryIds.PRACT,
	},
];

export default function BlackFridayPage() {
	const progressData = getNovemberProgress();

	const blackFridayData = {
		buttons: [
			{ text: "Ver Todas as Ofertas", link: "/#" },
			{ text: "Comprar Agora", link: "/#" },
		],
		infos: [
			{
				id: 1,
				title: progressData.currentTier?.icon || "💎",
				subtitle: progressData.tierName.toUpperCase(),
				description: "ofertas especiais ativas",
			},
			{
				id: 2,
				title: "30",
				subtitle: "DIAS",
				description: "de promoções em novembro",
			},
			{
				id: 3,
				title: "100%",
				subtitle: "GARANTIA",
				description: "satisfação ou dinheiro de volta",
			},
		],
		accordion: [
			{
				title: "Como Funcionam as Promoções de Novembro?",
				content: `Durante o mês de novembro, os preços mudam semanalmente. Quem chega primeiro garante a melhor condição! Atualmente você está na categoria ${progressData.tierName}.`,
			},
			{
				title: "Como Funcionam as Categorias?",
				content:
					"Semana DIAMANTE (01-07/11): Os descontos máximos acontecem nessa semana! Semana OURO (08-14/11): Ainda tem descontos muito expressivos. Semana PRATA (15-21/11): Você ainda tem bons descontos. Semana BRONZE (22-30/11): Sua última chance com descontos!",
			},
			{
				title: "Posso Combinar Descontos?",
				content:
					"Sim, você pode combinar as ofertas de novembro com outros benefícios, como cupons de desconto e programas de fidelidade.",
			},
			{
				title: "O que acontece em Dezembro?",
				content:
					"No mês de dezembro, os preços voltam ao normal. Não perca as oportunidades de novembro!",
			},
		],
	};
	return (
		<div
			className="col w-full items-center relative"
			style={{ backgroundColor: "#121212", scrollBehavior: "smooth" }}
		>
			<h1 className="sr-only">
				Promoções de Novembro - Ofertas Especiais em Cursos Jurídicos
			</h1>

			{/* Fita da Campanha Black Friday - Topo */}
			<div className="w-full">
				<Image
					alt="Campanha Black Friday 2025"
					src="/CAMPANHA BLACK FRIDAY - 2025.png"
					width={1200}
					height={200}
					className="w-full h-auto"
				/>
			</div>

			{/* Logo Black Friday */}
			<div className="flex justify-center py-8">
				<Image
					alt="Black Friday 2025 - MeuCurso"
					src="/logos/BLACK-FRIDAY-2025-3-600x419.png"
					width={600}
					height={419}
					className="max-w-md w-full h-auto"
				/>
			</div>
			<div className="flex flex-col md:flex-row gap-4 justify-center items-center">
				<Button className="min-w-[280px] transform animate-pulse rounded-full bg-gradient-to-r from-red-600 to-red-800 px-8 py-4 font-bold text-lg text-white shadow-lg transition-all duration-700 hover:scale-105 hover:from-red-700 hover:to-red-900">
					<a
						href="#produtos"
						className="text-white flex items-center gap-2"
					>
						🔥 VER OFERTAS CATEGORIA {progressData.tierName.toUpperCase()}
					</a>
				</Button>

				<Button className="bg-gradient-to-r from-red-700 to-red-900 hover:from-red-800 hover:to-red-950 text-white font-bold py-4 px-8 rounded-full text-lg shadow-lg transform hover:scale-105 transition-all min-w-[280px]">
					<a
						href="#produtos"
						className="text-white flex items-center gap-2"
					>
						⚡ COMPRAR AGORA - ACESSO IMEDIATO
					</a>
				</Button>
			</div>

			<div className="wrapper col max-w-7xl items-center gap-20 p-5">
				{/* Copywriting impactante */}
				<section className="flex justify-center gap-10 relative">
					<div className="flex-1 text-center">
						<h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
							<span className="text-red-500">Quem chega primeiro</span>
							<br />
							<span className="text-white">garante a melhor condição.</span>
							<br />
							<span className="text-red-400">Matricule-se!</span>
						</h2>

						<p className="text-xl md:text-2xl text-white mb-8 font-medium leading-relaxed">
							Durante o mês de novembro, os preços mudam — e só quem age primeiro garante o melhor valor!
						</p>

						{/* Informações das Semanas */}
						<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
							{/* Semana Diamante */}
							<div className="bg-cyan-900/30 border border-cyan-500/50 rounded-lg p-4 text-center">
								<div className="flex items-center justify-center gap-3 mb-2">
									<Image
										src="/icons/diamante.png"
										alt="Diamante"
										width={32}
										height={32}
										className="w-8 h-8"
									/>
									<h3 className="text-cyan-400 font-bold text-lg">Semana DIAMANTE</h3>
								</div>
								<p className="text-cyan-300 font-semibold mb-2">01 à 07/11</p>
								<p className="text-white text-sm">Os descontos máximos acontecem nessa semana!</p>
							</div>

							{/* Semana Ouro */}
							<div className="bg-yellow-900/30 border border-yellow-500/50 rounded-lg p-4 text-center">
								<div className="flex items-center justify-center gap-3 mb-2">
									<Image
										src="/icons/ouro.png"
										alt="Ouro"
										width={32}
										height={32}
										className="w-8 h-8"
									/>
									<h3 className="text-yellow-400 font-bold text-lg">Semana OURO</h3>
								</div>
								<p className="text-yellow-300 font-semibold mb-2">08 à 14/11</p>
								<p className="text-white text-sm">Ainda tem descontos muito expressivos nessa semana</p>
							</div>

							{/* Semana Prata */}
							<div className="bg-gray-700/30 border border-gray-400/50 rounded-lg p-4 text-center">
								<div className="flex items-center justify-center gap-3 mb-2">
									<Image
										src="/icons/prata.png"
										alt="Prata"
										width={32}
										height={32}
										className="w-8 h-8"
									/>
									<h3 className="text-gray-300 font-bold text-lg">Semana PRATA</h3>
								</div>
								<p className="text-gray-200 font-semibold mb-2">15 à 21/11</p>
								<p className="text-white text-sm">Você está na terceira semana ainda tem bons descontos</p>
							</div>

							{/* Semana Bronze */}
							<div className="bg-orange-900/30 border border-orange-500/50 rounded-lg p-4 text-center">
								<div className="flex items-center justify-center gap-3 mb-2">
									<Image
										src="/icons/bron.png"
										alt="Bronze"
										width={32}
										height={32}
										className="w-8 h-8"
									/>
									<h3 className="text-orange-400 font-bold text-lg">Semana BRONZE</h3>
								</div>
								<p className="text-orange-300 font-semibold mb-2">22 à 30/11</p>
								<p className="text-white text-sm">Mesmo que menor do que as semanas anterior, você tem uma última chance!</p>
							</div>
						</div>

						<div className="bg-red-900/30 border border-red-500/50 rounded-lg p-6">
							<p className="text-red-300 font-bold text-lg">
								No mês de dezembro, os preços voltam ao normal, não perca as oportunidades!
							</p>
						</div>
					</div>
				</section>
			</div>

			{/* Fita da Campanha Black Friday - Ponta a Ponta */}
			<div className="w-full mb-8">
				<Image
					alt="Campanha Black Friday 2025"
					src="/CAMPANHA BLACK FRIDAY - 2025.png"
					width={1200}
					height={200}
					className="w-full h-auto"
				/>
			</div>

			<div className="wrapper col max-w-7xl items-center gap-20 p-5">
				{/* Indicador de Progresso de Novembro */}
				<div className="p-6 relative border border-gray-600 rounded-xl shadow-2xl bg-gray-800/50 backdrop-blur-sm">
					<div className="relative z-10">
						<h3 className="text-white text-xl font-bold mb-4 text-center">
							Minha Black MeuCurso - Categoria {progressData.tierName}
						</h3>

						<div className="flex justify-center items-center mb-6">
							<div className="flex items-center justify-center w-24 h-24">
								<Image
									src={progressData.currentTier?.image || "/icons/diamante.png"}
									alt={progressData.currentTier?.name || "Diamante"}
									width={64}
									height={64}
									className="w-16 h-16"
								/>
							</div>
						</div>

						<div className="w-full bg-gray-700 rounded-full h-6 mb-4 relative overflow-hidden">
							<div
								className={`h-6 rounded-full transition-all duration-[5000ms] ease-out bg-gradient-to-r ${progressData.currentTier?.color || "from-cyan-400 to-blue-500"} relative animate-pulse`}
								style={{
									width: `${progressData.progressPercentage}%`,
								}}
							>
								<div className="absolute inset-0 bg-white opacity-20" />
							</div>
						</div>

						<div className="grid grid-cols-4 gap-2 text-sm text-gray-300 mb-4">
							{progressData.allTiers?.map((tier, index) => (
								<div
									key={tier.name}
									className={`text-center p-2 rounded transition-all duration-500 transform ${
										index === progressData.tierIndex
											? "bg-red-600/30 text-red-300 font-bold scale-105"
											: index < progressData.tierIndex
												? "bg-red-900/30 text-red-400"
												: "text-gray-400"
									}`}
								>
									<div className="flex justify-center mb-1">
										<Image
											src={tier.image || "/icons/diamante.png"}
											alt={tier.name}
											width={24}
											height={24}
											className="w-6 h-6"
										/>
									</div>
									<div className="text-xs">{tier.name}</div>
								</div>
							))}
						</div>

						<div className="text-center">
							<p className="text-white text-lg font-semibold mb-2">
								Dia {progressData.dayOfMonth} de {progressData.totalDays} -
								Novembro
							</p>
							<p className="text-yellow-400 font-bold animate-pulse">
								⚡ Categoria {progressData.tierName} ativa - Descontos especiais
								disponíveis!
							</p>
							<p className="text-gray-300 text-sm mt-2">
								Os descontos diminuem semanalmente. Aproveite enquanto está na
								categoria {progressData.tierName}!
							</p>
						</div>
					</div>
				</div>

				{/* Seção de Benefícios Exclusivos */}

				{/* Carousels para cada categoria */}
				<div
					id="produtos"
					className="w-full"
				>
					<h3 className="text-3xl font-bold text-white mb-8 text-center">
						Comece a Estudar!
					</h3>
				</div>
				{categories.map((cat) => (
					<div
						key={cat.urlKey}
						className="w-full"
					>
						<h2 className="text-2xl font-bold text-white mb-4 text-center">
							{cat.name}
						</h2>
						<ProductCarouselRender
							categoryUrlKey={cat.urlKey}
							category={cat.categoryId}
						/>
					</div>
				))}
			</div>

			{/* Fita da Campanha Black Friday - Após Produtos */}
			<div className="w-full mb-8">
				<Image
					alt="Campanha Black Friday 2025"
					src="/CAMPANHA BLACK FRIDAY - 2025.png"
					width={1200}
					height={200}
					className="w-full h-auto"
				/>
			</div>

			<div className="wrapper col max-w-7xl items-center gap-20 p-5">
				<Blog isDarkBackground />
				<AccordionMarkdown
					className="w-full text-white"
					items={blackFridayData.accordion}
				/>
			</div>

			{/* Floating Action Button para Mobile */}
			<div className="fixed bottom-2 left-4 right-4 z-50 md:hidden">
				<Button className="w-full bg-gradient-to-r from-red-600 to-red-800 hover:from-red-700 hover:to-red-900 py-4 text-lg font-bold animate-bounce shadow-2xl border-2 border-yellow-500">
					<Link
						href="/cursos"
						className="text-white flex items-center justify-center gap-2"
					>
						🔥 COMPRAR AGORA - CATEGORIA {progressData.tierName.toUpperCase()}
					</Link>
				</Button>
			</div>

			{/* Indicador de urgência flutuante no desktop */}
			<div className="hidden md:block fixed top-30 right-4 z-40 bg-red-600 text-white px-4 py-3 rounded-full shadow-2xl border-2 border-yellow-500 animate-pulse">
				<div className="text-center">
					<div className="font-bold text-sm">
						⏰ CATEGORIA {progressData.tierName.toUpperCase()}
					</div>
					<div className="text-xs">Ofertas limitadas!</div>
				</div>
			</div>
		</div>
	);
}
