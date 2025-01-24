import { CheckCircleIcon } from "lucide-react";

interface CourseAttributesProps
	extends Pick<Product, "ProductEcommerceAttributes"> {}
[];

const CourseAttributes = ({
	ProductEcommerceAttributes,
}: CourseAttributesProps) => {
	const attributes = JSON.parse(ProductEcommerceAttributes);

	return (
		<div className="flex w-full rounded-lg bg-neutral-500 p-4">
			{attributes.map(
				(item: { [s: string]: unknown } | ArrayLike<unknown>, index: any) =>
					Object.values(item)[0] && (
						<div>
							<CheckCircleIcon />
							<h2>{(Object.values(item)[0] as string) || ""}</h2>
							<span>{(Object.values(item)[1] as string) || ""}</span>
						</div>
					),
			)}
		</div>
	);
};

export { CourseAttributes, type CourseAttributesProps };
