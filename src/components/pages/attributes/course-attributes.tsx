interface CourseAttributesProps
	extends Pick<Product, "ProductEcommerceAttributes"> {}
[];

const CourseAttributes = ({
	ProductEcommerceAttributes,
}: CourseAttributesProps) => {
	const attributes = JSON.parse(ProductEcommerceAttributes as string);

	return (
		<div className="col gap-2 text-justify">
			{attributes?.map(
				(item: { [s: string]: string }, key: string) =>
					Object.values(item)[0] && (
						<div
							// biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
							key={key}
							className="flex flex-1 gap-2 text-nowrap font-medium"
						>
							<p>{(Object.values(item)[0] as string) || ""}</p>
							<p className="">{(Object.values(item)[1] as string) || ""}</p>
						</div>
					),
			)}
		</div>
	);
};

export { CourseAttributes, type CourseAttributesProps };
