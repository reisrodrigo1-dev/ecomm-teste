import { MarkdownAccordion } from "@/components/markdown/markdown-accordion";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";

interface AccordionProps {
	items: {
		title: string;
		content: string;
	}[];
	className?: string;
}

const AccordionComponent = ({ items, className }: AccordionProps) => {
	return (
		<Accordion
			type="multiple"
			className={className}
		>
			{items.map((item, i) => (
				<AccordionItem
					value={item.title}
					key={`${item.title}-${i}`}
					className="bg-neutral-900 first:rounded-t-md last:rounded-b-md last:[&>div]:rounded-b-md"
				>
					<AccordionTrigger className="px-5">
						<MarkdownAccordion content={item.title} />
					</AccordionTrigger>
					<AccordionContent className=" bg-neutral-800 pt-3 pr-40 pl-5">
						<MarkdownAccordion content={item.content} />
					</AccordionContent>
				</AccordionItem>
			))}
		</Accordion>
	);
};

export { AccordionComponent, type AccordionProps };
