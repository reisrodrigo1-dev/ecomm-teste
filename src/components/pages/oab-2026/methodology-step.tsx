import { ReactNode } from "react";

interface MethodologyStepProps {
	step: {
		stepNumber: string;
		title: string;
		description: string;
		icon: ReactNode;
	};
}

export function MethodologyStep({ step }: MethodologyStepProps) {
	return (
		<div className="text-center">
			<div className="rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 border-2" style={{
				backgroundColor: 'rgba(163, 18, 23, 0.3)',
				borderColor: '#D41B20'
			}}>
				{step.icon}
			</div>
			<div className="text-sm font-semibold mb-2 text-red-200">
				{step.stepNumber}
			</div>
			<h3 className="text-lg font-bold mb-3 text-white">
				{step.title}
			</h3>
			<p className="text-sm text-red-100 opacity-90">
				{step.description}
			</p>
		</div>
	);
}