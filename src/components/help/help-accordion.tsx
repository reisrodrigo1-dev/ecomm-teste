import type { ReactNode } from "react";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "../ui/accordion";

interface HelpAccordionProps {
	children: ReactNode;
}

const HelpAccordionItem = ({
	id,
	title,
	children,
}: { title: string; id: string; children: ReactNode }) => {
	return (
		<AccordionItem
			value={id}
			className="last:border-0"
		>
			<AccordionTrigger className="text-start font-semibold text-lg">
				{title}
			</AccordionTrigger>
			<AccordionContent className="text-justify text-base">
				{children}
			</AccordionContent>
		</AccordionItem>
	);
};

const HelpAccordion = ({ children }: HelpAccordionProps) => {
	return (
		<Accordion
			className="w-full"
			type="multiple"
		>
			{children}
		</Accordion>
	);
};

export { HelpAccordion, HelpAccordionItem };
