import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { PlanCard } from "@/components/pages/oab-2026/plan-card";
import { TestimonialCard } from "@/components/pages/oab-2026/testimonial-card";
import { MethodologyStep } from "@/components/pages/oab-2026/methodology-step";
import { 
	oab2026Plans, 
	testimonials, 
	methodologySteps, 
	statistics, 
	comparisonData, 
	faqData 
} from "@/components/pages/oab-2026/data";

export { metadata } from "./metadata";

export default function OAB2026Page() {
	return (
		<div className="min-h-screen bg-gray-50">
			{/* Hero Section */}
			<section className="bg-gradient-to-br from-red-600 via-red-700 to-red-800 text-white py-20 relative overflow-hidden" style={{
				background: 'linear-gradient(to bottom right, #A31217, #8B0F14, #730C11)'
			}}>
				<div className="absolute top-0 left-0 w-full h-full">
					<div className="absolute top-20 left-20 w-40 h-40 bg-yellow-400 rounded-full blur-3xl opacity-10 animate-pulse"></div>
					<div className="absolute bottom-20 right-20 w-32 h-32 bg-white rounded-full blur-3xl opacity-5 animate-pulse"></div>
					<div className="absolute top-1/2 left-1/4 w-24 h-24 rounded-full blur-2xl opacity-10 animate-bounce" style={{backgroundColor: '#A31217'}}></div>
				</div>
				<div className="container mx-auto px-4 relative">
					<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
						{/* Left Content */}
						<div>
							<h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
								Preparação, do zero à aprovação, com a estratégia mais eficiente para a{" "}
								<span style={{color: '#ffee00ff'}}>1ª Fase da OAB</span>
							</h1>
							<p className="text-xl mb-8 opacity-90">
								A metodologia que já aprovou mais de 60.000 alunos na OAB, com cronograma personalizado e materiais atualizados.
							</p>
							<Button size="lg" className="text-white font-bold text-lg px-8 py-4 rounded-full hover:opacity-90 transition-all duration-300" style={{
								backgroundColor: '#A31217'
							}}>
								COMECE SEUS ESTUDOS
							</Button>
						</div>
						
						{/* Right Content - Platform Mockup */}
						<div className="relative">
							<div className="bg-white rounded-2xl shadow-2xl p-6 transform rotate-2 hover:rotate-0 transition-transform duration-300">
								<div className="rounded-xl p-4 mb-4" style={{backgroundColor: '#FFE5E6'}}>
									<div className="flex items-center gap-3 mb-3">
										<div className="w-8 h-8 rounded-full" style={{backgroundColor: '#A31217'}}></div>
										<div className="text-gray-800 font-semibold">Plataforma MeuCurso</div>
									</div>
									<div className="grid grid-cols-3 gap-2 mb-3">
										<div className="bg-white rounded p-2 text-xs text-gray-600">Cronograma</div>
										<div className="bg-white rounded p-2 text-xs text-gray-600">Questões</div>
										<div className="bg-white rounded p-2 text-xs text-gray-600">Aulas</div>
									</div>
									<div className="bg-green-100 rounded-lg p-3">
										<div className="text-green-800 text-sm font-semibold">Progresso: 65%</div>
										<div className="h-2 rounded-full mt-1" style={{backgroundColor: '#A31217'}}></div>
									</div>
								</div>
								<div className="grid grid-cols-2 gap-3">
									<div className="bg-gray-100 rounded p-3 text-xs text-gray-600">Simulados</div>
									<div className="bg-gray-100 rounded p-3 text-xs text-gray-600">Materiais</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Statistics Section */}
			<section className="py-16 bg-white">
				<div className="container mx-auto px-4">
					<h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
						Quando o assunto é OAB, <span style={{color: '#A31217'}}>nós dominamos</span>
					</h2>
					<div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
						{statistics.map((stat, index) => (
							<div key={index} className="p-6">
								<div className="text-4xl font-bold mb-2" style={{color: '#A31217'}}>{stat.number}</div>
								<p className="text-gray-600 font-medium">{stat.description}</p>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* Plans Section */}
			<section className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900 relative overflow-hidden">
				<div className="absolute top-0 left-0 w-full h-full">
					<div className="absolute top-10 left-10 w-32 h-32 rounded-full blur-3xl opacity-20 animate-pulse" style={{backgroundColor: '#A31217'}}></div>
					<div className="absolute bottom-10 right-10 w-40 h-40 rounded-full blur-3xl opacity-15 animate-pulse" style={{backgroundColor: '#D41B20'}}></div>
					<div className="absolute top-1/3 right-1/4 w-28 h-28 bg-yellow-400 rounded-full blur-2xl opacity-10 animate-bounce"></div>
				</div>
				<div className="container mx-auto px-4 relative">
					<div className="text-center mb-12">
						<Badge className="text-white text-lg px-6 py-2 mb-6" style={{backgroundColor: '#A31217'}}>
							🎯 PLANOS ESPECIAIS PARA OAB 2026
						</Badge>
						<h2 className="text-4xl font-bold text-white mb-6">
							Aproveite os <span style={{color: '#FF6B6F'}}>Menores Preços</span> da História!
						</h2>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
						{oab2026Plans.map((plan, index) => (
							<PlanCard key={index} plan={plan} />
						))}
					</div>
					
					<div className="text-center mt-12">
						<p className="text-white text-lg mb-4">
							Não sabe qual prova da OAB você vai fazer?
						</p>
						<Button className="text-white px-8 py-3 rounded-full hover:opacity-90 transition-all duration-300" style={{backgroundColor: '#A31217'}}>
							Clique aqui
						</Button>
					</div>
				</div>
			</section>

			{/* Urgency Section */}
			<section className="py-12 text-white relative overflow-hidden" style={{
				background: 'linear-gradient(to right, #A31217, #8B0F14)'
			}}>
				<div className="absolute top-0 left-0 w-full h-full">
					<div className="absolute top-5 left-16 w-24 h-24 bg-yellow-400 rounded-full blur-2xl opacity-15 animate-pulse"></div>
					<div className="absolute bottom-5 right-16 w-20 h-20 bg-white rounded-full blur-2xl opacity-10 animate-pulse"></div>
				</div>
				<div className="container mx-auto px-4 text-center relative">
					<div className="max-w-4xl mx-auto">
						<h2 className="text-3xl font-bold mb-4 drop-shadow-lg">
							⚠️ ATENÇÃO: Vagas Limitadas!
						</h2>
						<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
							<div className="bg-white/20 rounded-lg p-4 backdrop-blur-sm border border-white/30">
								<div className="text-3xl font-bold text-yellow-300 drop-shadow-lg">487</div>
								<div className="text-sm text-white font-semibold">Vagas restantes</div>
							</div>
							<div className="bg-white/20 rounded-lg p-4 backdrop-blur-sm border border-white/30">
								<div className="text-3xl font-bold text-yellow-300 drop-shadow-lg">1,234</div>
								<div className="text-sm text-white font-semibold">Já se matricularam</div>
							</div>
							<div className="bg-white/20 rounded-lg p-4 backdrop-blur-sm border border-white/30">
								<div className="text-3xl font-bold text-yellow-300 drop-shadow-lg">10</div>
								<div className="text-sm text-white font-semibold">Dias restantes</div>
							</div>
						</div>
						<p className="text-xl mb-4 text-white font-semibold drop-shadow-lg">
							Mais de <strong className="text-yellow-300">1.200 alunos</strong> já garantiram sua vaga nesta turma especial!
						</p>
						<p className="text-lg text-white font-semibold drop-shadow-lg">
							🔥 As turmas anteriores esgotaram em menos de 48 horas
						</p>
					</div>
				</div>
			</section>

			{/* Testimonials Section */}
			<section className="py-16 overflow-hidden" style={{
				background: 'linear-gradient(to bottom right, #FFF5F5, #FFFFFF)'
			}}>
				<div className="container mx-auto px-4">
					<h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
						O que os alunos falam do <span style={{color: '#A31217'}}>MeuCurso 1ª Fase</span>?
					</h2>
					
					{/* Animated Testimonials Carousel */}
					<div className="testimonial-carousel relative">
						{/* First Row - Moving Left */}
						<div className="flex space-x-6 mb-6 animate-testimonial-left" style={{
							width: 'calc(320px * 8 + 6rem * 7)'
						}}>
							{testimonials.slice(0, 4).map((testimonial, index) => (
								<div key={`row1-${index}`} className="flex-shrink-0 w-80">
									<TestimonialCard testimonial={testimonial} />
								</div>
							))}
							{/* Duplicate for seamless loop */}
							{testimonials.slice(0, 4).map((testimonial, index) => (
								<div key={`row1-dup-${index}`} className="flex-shrink-0 w-80">
									<TestimonialCard testimonial={testimonial} />
								</div>
							))}
						</div>
						
						{/* Second Row - Moving Right */}
						<div className="flex space-x-6 animate-testimonial-right" style={{
							width: 'calc(320px * 8 + 6rem * 7)',
							transform: 'translateX(-50%)'
						}}>
							{testimonials.slice(4, 8).map((testimonial, index) => (
								<div key={`row2-${index}`} className="flex-shrink-0 w-80">
									<TestimonialCard testimonial={testimonial} />
								</div>
							))}
							{/* Duplicate for seamless loop */}
							{testimonials.slice(4, 8).map((testimonial, index) => (
								<div key={`row2-dup-${index}`} className="flex-shrink-0 w-80">
									<TestimonialCard testimonial={testimonial} />
								</div>
							))}
						</div>
					</div>
				</div>
			</section>

			{/* Methodology Section */}
			<section className="py-16 text-white relative overflow-hidden" style={{
				background: 'linear-gradient(to right, #A31217, #8B0F14)'
			}}>
				<div className="absolute top-0 left-0 w-full h-full">
					<div className="absolute top-16 left-12 w-36 h-36 bg-yellow-400 rounded-full blur-3xl opacity-10 animate-pulse"></div>
					<div className="absolute bottom-16 right-12 w-28 h-28 bg-white rounded-full blur-3xl opacity-8 animate-pulse"></div>
					<div className="absolute top-1/2 left-1/2 w-20 h-20 rounded-full blur-2xl opacity-15 animate-bounce transform -translate-x-1/2 -translate-y-1/2" style={{backgroundColor: '#D41B20'}}></div>
				</div>
				<div className="container mx-auto px-4 relative">
					<h2 className="text-3xl font-bold text-center mb-12">
						Metodologia Comprovada
					</h2>
					<div className="grid grid-cols-1 md:grid-cols-5 gap-6">
						{methodologySteps.map((step, index) => (
							<MethodologyStep key={index} step={step} />
						))}
					</div>
				</div>
			</section>

			{/* Comparison Section */}
			<section className="py-16 bg-white">
				<div className="container mx-auto px-4">
					<h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
						Você não deve estudar por outros métodos
					</h2>
					<div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
						{/* Outros métodos */}
						<div>
							<h3 className="text-2xl font-bold mb-6 text-red-700">Outros métodos</h3>
							<div className="space-y-4">
								{comparisonData.otherMethods.map((item, index) => (
									<div key={index} className="flex items-start gap-3 p-4 bg-red-100 rounded-lg border border-red-200">
										<div className="w-6 h-6 bg-red-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
											<span className="text-white text-sm font-bold">✕</span>
										</div>
										<p className="text-red-900 font-medium">{item}</p>
									</div>
								))}
							</div>
						</div>

						{/* Nosso método */}
						<div>
							<h3 className="text-2xl font-bold mb-6" style={{color: '#A31217'}}>Nosso método</h3>
							<div className="space-y-4">
								{comparisonData.ourMethod.map((item, index) => (
									<div key={index} className="flex items-start gap-3 p-4 rounded-lg border" style={{
										backgroundColor: '#FFE5E6',
										borderColor: '#FFCCCF'
									}}>
										<div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1" style={{backgroundColor: '#A31217'}}>
											<CheckCircle className="w-4 h-4 text-white" />
										</div>
										<p className="font-medium" style={{color: '#8B0F14'}}>{item}</p>
									</div>
								))}
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Guarantee Section */}
			<section className="py-16 text-white relative overflow-hidden" style={{
				background: 'linear-gradient(to right, #A31217, #8B0F14)'
			}}>
				<div className="absolute inset-0 opacity-5">
					<div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-2xl"></div>
					<div className="absolute bottom-10 right-10 w-40 h-40 bg-yellow-300 rounded-full blur-2xl"></div>
				</div>
				<div className="container mx-auto px-4 text-center relative">
					<div className="max-w-4xl mx-auto">
						<div className="bg-white/20 rounded-full p-6 w-32 h-32 mx-auto mb-6 flex items-center justify-center backdrop-blur-sm border-4 border-white/50">
							<CheckCircle className="w-16 h-16 text-white drop-shadow-lg" />
						</div>
						<h2 className="text-4xl font-bold mb-6 drop-shadow-xl">
							🛡️ Garantia <span className="text-yellow-300 drop-shadow-lg">100% Blindada</span>
						</h2>
						<div className="bg-white/30 backdrop-blur-sm rounded-2xl p-8 border-2 border-white/50">
							<p className="text-2xl mb-6 font-semibold text-white drop-shadow-lg">
								Teste nosso método por <span className="text-yellow-300 font-bold drop-shadow-lg">7 dias</span> sem risco!
							</p>
							<p className="text-xl mb-4 text-white drop-shadow-lg">
								Se você não gostar por qualquer motivo, devolvemos 
								<strong className="text-yellow-300 drop-shadow-lg"> 100% do seu dinheiro</strong> sem perguntas!
							</p>
							<div className="flex justify-center items-center gap-4 text-lg text-white">
								<div className="flex items-center gap-2">
									<CheckCircle className="w-6 h-6 text-green-400 drop-shadow-lg" />
									<span className="font-semibold drop-shadow-lg">Sem burocracia</span>
								</div>
								<div className="flex items-center gap-2">
									<CheckCircle className="w-6 h-6 text-green-400 drop-shadow-lg" />
									<span className="font-semibold drop-shadow-lg">Reembolso rápido</span>
								</div>
								<div className="flex items-center gap-2">
									<CheckCircle className="w-6 h-6 text-green-400 drop-shadow-lg" />
									<span className="font-semibold drop-shadow-lg">Risco zero</span>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* FAQ Section */}
			<section className="py-16" style={{backgroundColor: '#FFF5F5'}}>
				<div className="container mx-auto px-4">
					<h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
						OABeiro, restou alguma dúvida?
					</h2>
					<div className="max-w-3xl mx-auto space-y-4">
						{faqData.map((faq, index) => (
							<div key={index} className="bg-white p-6 rounded-lg shadow-sm border" style={{borderColor: '#FFCCCF'}}>
								<h3 className="font-bold text-lg mb-2" style={{color: '#A31217'}}>{faq.question}</h3>
								<p className="text-gray-600">{faq.answer}</p>
							</div>
						))}
					</div>
				</div>
			</section>
		</div>
	);
}
