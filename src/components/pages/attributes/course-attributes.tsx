import { VerifiedIcon } from "lucide-react";
import { parseAttributes } from "@/lib/utils";

interface CourseAttributesProps {
	attributes: Pick<Product, "ProductEcommerceAttributes">[] | JSON | string;
}

const CourseAttributes = ({ attributes }: CourseAttributesProps) => {
	const parsedAttributes = parseAttributes(attributes as string);

	if (!parsedAttributes.length) return null;

	return (
		<div className="flex w-full gap-2 divide-x-3 divide-foreground/50 rounded-2xl border-3 border-foreground/50 p-5 text-justify">
			{parsedAttributes.map((item, i) => (
				<div
					key={i + item.title}
					className="col aspect-square w-32 flex-1 items-center gap-5 font-medium"
				>
					<VerifiedIcon className="text-accent-primary" />
					<div className="col items-center">
						<p className="text-center font-black text-xl">{item.title}</p>
						<p className="h-12 max-w-36 text-center">{item.value}</p>
					</div>
				</div>
			))}
		</div>
	);
};

export { CourseAttributes, type CourseAttributesProps };
