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
		<AccordionItem value={id}>
			<AccordionTrigger className="w-[850px] text-start font-semibold text-lg">
				{title}
			</AccordionTrigger>
			<AccordionContent className="mt-2 max-w-[800px] pb-6 pl-2 ">
				<p className="text-justify text-base">{children}</p>
			</AccordionContent>
		</AccordionItem>
	);
};

const HelpAccordion = ({ children }: HelpAccordionProps) => {
	return <Accordion type="multiple">{children}</Accordion>;
};

export { HelpAccordion, HelpAccordionItem };
