import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "@phosphor-icons/react/dist/ssr";

interface PlanCardProps {
	plan: {
		id: string;
		title: string;
		duration: string;
		description: string;
		originalPrice?: string;
		installmentPrice?: string;
		cashPrice?: string;
		features: string[];
		available: boolean;
		highlighted?: boolean;
		startDate?: string;
	};
}

export function PlanCard({ plan }: PlanCardProps) {
	const cardClasses = plan.available 
		? plan.highlighted 
			? "rounded-xl p-6 shadow-2xl border-2 transform hover:scale-105 transition-all duration-300 relative text-white" 
			: "bg-gray-800 rounded-xl p-6 shadow-lg transform hover:scale-102 transition-all duration-300 text-white"
		: "bg-gray-700 rounded-xl p-6 shadow-lg opacity-60 text-gray-400";
		
	const cardStyle = plan.available && plan.highlighted ? {
		backgroundColor: '#A31217',
		borderColor: '#D41B20'
	} : {};

	return (
		<div className={cardClasses} style={cardStyle}>
			{plan.highlighted && plan.available && (
				<>
					{/* Animated Background for Highlighted Card */}
					<div className="absolute inset-0 overflow-hidden rounded-xl">
						<div className="absolute top-2 right-2 w-12 h-12 bg-yellow-400 rounded-full blur-xl opacity-20 animate-pulse"></div>
						<div className="absolute bottom-2 left-2 w-8 h-8 bg-white rounded-full blur-lg opacity-15 animate-pulse"></div>
						<div className="absolute top-1/2 left-1/4 w-6 h-6 rounded-full blur-md opacity-25 animate-bounce" style={{backgroundColor: '#FF6B6F'}}></div>
					</div>
					<div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
						<Badge className="text-white font-bold px-4 py-2 text-sm shadow-lg" style={{backgroundColor: '#D41B20'}}>
							MELHOR OFERTA
						</Badge>
					</div>
				</>
			)}
			{!plan.highlighted && plan.available && (
				<div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
					<Badge className="text-white font-bold px-4 py-2 text-sm shadow-lg" style={{backgroundColor: '#D41B20'}}>
						MELHOR OFERTA
					</Badge>
				</div>
			)}
			<div className="text-center mb-4 relative z-10">
				<Badge className={plan.available ? plan.highlighted ? "text-white mb-2" : "bg-gray-600 text-white mb-2" : "bg-gray-600 text-gray-400 mb-2"} style={plan.available && plan.highlighted ? {backgroundColor: '#D41B20'} : {}}>
					{plan.id}
				</Badge>
				<h3 className={`text-2xl font-bold mb-2 ${plan.available ? plan.highlighted ? "text-white" : "text-white" : "text-gray-500"}`}>
					{plan.title}
				</h3>
				<p className={`text-sm ${plan.available ? plan.highlighted ? "text-red-100" : "text-gray-300" : "text-gray-500"}`}>
					{plan.description}
				</p>
			</div>

			<div className="text-center mb-6 relative z-10">
				{plan.available ? (
					<>
						{plan.originalPrice && (
							<div className={`text-sm line-through ${plan.highlighted ? "text-red-200" : "text-gray-500"}`}>{plan.originalPrice}</div>
						)}
						{plan.installmentPrice && (
							<div className={`text-sm ${plan.highlighted ? "text-red-100" : "text-gray-400"}`}>{plan.installmentPrice}</div>
						)}
						{plan.cashPrice && (
							<div className={`text-2xl font-bold ${plan.highlighted ? "text-white" : ""}`} style={!plan.highlighted ? {color: '#A31217'} : {}}>{plan.cashPrice}</div>
						)}
					</>
				) : (
					<div className="text-lg font-bold text-gray-500">Inscrições encerradas</div>
				)}
			</div>

			<ul className={`space-y-2 mb-6 text-sm relative z-10 ${plan.available ? plan.highlighted ? "text-gray-200" : "text-gray-300" : "text-gray-500"}`}>
				{plan.features.map((feature, index) => (
					<li key={index} className="flex items-center gap-2">
						<CheckCircle className={`w-4 h-4 ${plan.available ? plan.highlighted ? "" : "text-gray-400" : "text-gray-500"}`} style={plan.available && plan.highlighted ? {color: '#FFB3B5'} : {}} />
						{feature}
					</li>
				))}
				{plan.startDate && (
					<li className="flex items-center gap-2">
						<CheckCircle className={`w-4 h-4 ${plan.available ? plan.highlighted ? "" : "text-gray-400" : "text-gray-500"}`} style={plan.available && plan.highlighted ? {color: '#FFB3B5'} : {}} />
						Início dos estudos: {plan.startDate}
					</li>
				)}
			</ul>

			<Button 
				disabled={!plan.available}
				className={plan.available 
					? plan.highlighted 
						? "w-full text-white font-bold py-3 px-6 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300 relative z-10"
						: "w-full text-white font-bold py-3 hover:opacity-90 transition-all duration-300 relative z-10"
					: "w-full bg-gray-500 text-gray-300 cursor-not-allowed relative z-10"
				}
				style={plan.available ? {
					backgroundColor: plan.highlighted ? '#D41B20' : '#A31217'
				} : {}}
			>
				{plan.available 
					? plan.highlighted 
						? "GARANTIR VAGA AGORA!" 
						: "Comprar agora" 
					: "⚠️ Indisponível"
				}
			</Button>
		</div>
	);
}