import { CheckCircle } from "@phosphor-icons/react/dist/ssr";

interface CourseAttributesProps
	extends Pick<Product, "ProductEcommerceAttributes"> {}
[];

const CourseAttributes = ({
	ProductEcommerceAttributes,
}: CourseAttributesProps) => {
	const attributes = JSON.parse(ProductEcommerceAttributes as string);

	return (
		<div className="flex max-w-[300px] flex-wrap gap-5">
			{attributes.map(
				(item: { [s: string]: string }, key: string) =>
					Object.values(item)[0] && (
						<div
							// biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
							key={key}
							className="flex flex-1 gap-2 text-nowrap font-semibold"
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
