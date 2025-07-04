import { MarkdownAccordion } from "@/components/markdown/markdown-accordion";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

interface AccordionProps {
	items: {
		title: string;
		content: string;
	}[];
	className?: string;
	backgroundColor?: "background" | "bright" | "dark";
}

const AccordionMarkdown = ({
	items,
	className,
	backgroundColor = "background",
}: AccordionProps) => {
	return (
		<Accordion
			type="multiple"
			className={cn(className, "rounded-md border")}
		>
			{items.map((item, i) => (
				<AccordionItem
					value={item.title}
					key={`${item.title}-${i}`}
					className={cn("last:[&>div]:rounded-b-md")}
				>
					<AccordionTrigger
						className={cn(
							"px-5",
							backgroundColor === "dark" && "bg-neutral-700",
							backgroundColor === "background" && "dark:bg-neutral-800/45",
							backgroundColor === "bright" && "bg-white",
						)}
					>
						<MarkdownAccordion content={item.title} />
					</AccordionTrigger>
					<AccordionContent
						className={cn(
							"pt-3 pr-20 pl-5",
							backgroundColor === "dark" && "bg-neutral-800",
							backgroundColor === "bright" && "bg-white",
							backgroundColor === "background" &&
								"bg-background dark:brightness-85",
						)}
					>
						<MarkdownAccordion content={item.content} />
					</AccordionContent>
				</AccordionItem>
			))}
		</Accordion>
	);
};

export { AccordionMarkdown, type AccordionProps };
