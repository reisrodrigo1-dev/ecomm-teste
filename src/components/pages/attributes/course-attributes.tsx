import { VerifiedIcon } from "lucide-react";

interface Attribute  {
	title: string
	value: string
}


interface CourseAttributesProps {
	attributes: Pick<Product, "ProductEcommerceAttributes">[] | JSON | string;
}

const CourseAttributes = ({ attributes }: CourseAttributesProps) => {
	const parsedAttributes: any[] = JSON.parse(attributes as unknown as string);
	const attributesFormatted: Attribute[] = parsedAttributes
    .map((item: { [s: string]: string }) => ({
                title: Object.values(item)[0] as string,
                value: Object.values(item)[1] as string 
            })
        
    )
    .filter((item) => item.title == null  && item.value == null);

	console.log(attributesFormatted)

	if (!attributesFormatted.length) return null


	return (
		<div className="flex gap-2 divide-x-3 divide-foreground/50 rounded-2xl border-3 border-foreground/50 p-5 text-justify w-full">
			{attributesFormatted.map( (item, i) => 
						<div
							key={i + item.title}
							className="col aspect-square w-32 flex-1 items-center gap-5 font-medium"
						>
							<VerifiedIcon className="text-accent-primary" />
							<div className="col items-center">
								<p className="font-black text-xl text-center">
									{item.title}
								</p>
								<p className="h-12 max-w-36 text-center">
									{item.value}
								</p>
							</div>
						</div>
					)}
			
		</div>
	);
};

export { CourseAttributes, type CourseAttributesProps };
