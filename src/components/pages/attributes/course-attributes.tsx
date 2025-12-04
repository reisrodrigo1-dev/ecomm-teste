import { VerifiedIcon } from "lucide-react";
import { parseAttributes } from "@/lib/utils";

interface CourseAttributesProps {
	attributes: Pick<Product, "ProductEcommerceAttributes">[] | JSON | string;
}

const CourseAttributes = ({ attributes }: CourseAttributesProps) => {
	const parsedAttributes = parseAttributes(attributes as string);

	if (!parsedAttributes.length) return null;

	return (
		<div className="col w-full items-center gap-5 divide-y-2 divide-foreground/50 rounded-2xl border-3 border-foreground/50 p-5 text-justify md:flex-row md:gap-2 md:divide-x-3 md:divide-y-0 md:items-start">
			{parsedAttributes.map((item, i) => (
				<div
					key={i + item.title}
					className="col w-32 flex-1 items-center gap-5 font-medium"
				>
					<VerifiedIcon className="text-accent-primary" />
					<div className="col aspect-square items-center">
						<p className="text-center font-black text-xl">{item.title}</p>
						<p className="h-12 max-w-36 text-center">{item.value}</p>
					</div>
				</div>
			))}
		</div>
	);
};

export { CourseAttributes, type CourseAttributesProps };
