interface MotivesToBuyCardProps {
	title: string;
	content: string;
}

const MotivesToBuyCard = ({ content, title }: MotivesToBuyCardProps) => {
	return (
		<div className="col aspect-square max-w-[260px] items-center justify-center gap-5 rounded-4xl border border-muted bg-accent p-6">
			<h2 className="text-center font-black text-muted-foreground text-xl">
				{title}
			</h2>
			<p className="text-justify font-light text-sm">{content}</p>
		</div>
	);
};

export { MotivesToBuyCard, type MotivesToBuyCardProps };
