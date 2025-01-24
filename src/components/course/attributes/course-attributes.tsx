import { CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { CheckCircleIcon } from "lucide-react";

interface CourseAttributesProps
	extends Pick<Product, "ProductEcommerceAttributes"> {}
[];

const CourseAttributes = ({
	ProductEcommerceAttributes,
}: CourseAttributesProps) => {
	const attributes = JSON.parse(ProductEcommerceAttributes as string);

	return (
		<div className="flex w-full rounded-lg bg-neutral-200 p-7">
			<div className="col w-full divide-y-2 divide-neutral-500/35 text-center md:grid md:auto-cols-fr md:grid-flow-col md:divide-x-2 md:divide-y-0">
				{attributes.map(
					(item: { [s: string]: string }, key: string) =>
						Object.values(item)[0] && (
							<div
								// biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
								key={key}
								className="col h-full flex-1 items-center justify-between gap-3 py-6 text-attribute md:row-span-1 md:px-3 md:py-0"
							>
								<CheckCircle
									size={48}
									weight="fill"
									className="text-yellow-500 "
								/>
								<h2 className="font-bold text-5xl">
									{(Object.values(item)[0] as string) || ""}
								</h2>
								<span className="font-bold text-lg">
									{(Object.values(item)[1] as string) || ""}
								</span>
							</div>
						),
				)}
			</div>
		</div>
	);
};

export { CourseAttributes, type CourseAttributesProps };
