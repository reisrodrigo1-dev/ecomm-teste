interface MotivesToBuyCardProps {
    title: string,
    content: string
}

const MotivesToBuyCard = ({ content, title }: MotivesToBuyCardProps) => {
    return (
        <div className="col h-[250px] w-[300px] gap-5 rounded-4xl border border-muted bg-accent p-10">
            <h2 className="font-black text-muted-foreground text-xl">{title}</h2>
            <p className="text-justify font-light text-sm">
                {content}
            </p>
        </div>
    );
};

export { MotivesToBuyCard, type MotivesToBuyCardProps };