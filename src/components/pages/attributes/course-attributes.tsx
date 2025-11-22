import { VerifiedIcon } from "lucide-react";

interface CourseAttributesProps {
	attributes: Pick<Product, "ProductEcommerceAttributes">[] | JSON | string;
}

const CourseAttributes = ({ attributes }: CourseAttributesProps) => {
	const parsedAttributes = JSON.parse(attributes as unknown as string);

	return (
		<div className="flex gap-2 divide-x-3 divide-foreground/50 rounded-2xl border-3 border-foreground/50 p-5 text-justify w-full">
			{parsedAttributes.map(
				(item: { [s: string]: string }, key: string) =>
					Object.values(item)[0] && (
						<div
							// biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
							key={key}
							className="col aspect-square w-32 flex-1 items-center gap-5 font-medium"
						>
							<VerifiedIcon className="text-accent-primary" />
							<div className="col items-center">
								<p className="font-black text-xl text-center">
									{(Object.values(item)[0] as string) || ""}
								</p>
								<p className="h-12 max-w-36 text-center">
									{(Object.values(item)[1] as string) || ""}
								</p>
							</div>
						</div>
					),
			)}
		</div>
	);
};

export { CourseAttributes, type CourseAttributesProps };
