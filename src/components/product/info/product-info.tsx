import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { productsInfo } from "@/constants/products-data";

interface ProductInfoProps {}

const ProductInfo = (props: ProductInfoProps) => {
	return (
		<Accordion type="multiple">
			{productsInfo.map((item) => (
				<AccordionItem
					value={item.title}
					key={item.title}
					className="w-[650px]"
				>
					<AccordionTrigger>{item.title}</AccordionTrigger>
					<AccordionContent className="">
						{typeof item.content === "string" && item.content}

						{typeof item.content !== "string" && (
							<ol className="list-inside list-decimal">
								{item.content.map((items) => (
									<li key={items}>{items}</li>
								))}
							</ol>
						)}
					</AccordionContent>
				</AccordionItem>
			))}
		</Accordion>
	);
};

export { ProductInfo, type ProductInfoProps };
