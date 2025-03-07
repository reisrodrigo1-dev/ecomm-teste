import { CheckCircle } from "@phosphor-icons/react/dist/ssr";

interface CourseAttributesProps
	extends Pick<Product, "ProductEcommerceAttributes"> {}
[];

const CourseAttributes = ({
	ProductEcommerceAttributes,
}: CourseAttributesProps) => {
	const attributes = JSON.parse(ProductEcommerceAttributes as string);

	return (
		<div className="grid max-w-[300px] grid-cols-2 gap-x-5">
			{attributes.map(
				(item: { [s: string]: string }, key: string) =>
					Object.values(item)[0] && (
						<div
							// biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
							key={key}
							className="flex max-w-[300px] flex-1 gap-2 font-semibold"
						>
							<p className="text-amber-600">
								{(Object.values(item)[0] as string) || ""}
							</p>
							<p className="">{(Object.values(item)[1] as string) || ""}</p>
						</div>
					),
			)}
		</div>
	);
};

export { CourseAttributes, type CourseAttributesProps };
