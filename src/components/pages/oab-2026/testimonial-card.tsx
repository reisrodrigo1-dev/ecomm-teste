import { Star } from "@phosphor-icons/react/dist/ssr";

interface TestimonialCardProps {
	testimonial: {
		text: string;
		author: string;
		rating?: number;
	};
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
	const rating = testimonial.rating || 5;

	return (
		<div className="bg-white p-6 rounded-lg h-full shadow-md border" style={{borderColor: '#FFCCCF'}}>
			<div className="flex mb-4">
				{[...Array(rating)].map((_, i) => (
					<Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
				))}
			</div>
			<p className="text-gray-600 mb-4 italic">
				&ldquo;{testimonial.text}&rdquo;
			</p>
			<p className="font-semibold" style={{color: '#A31217'}}>
				{testimonial.author}
			</p>
		</div>
	);
}