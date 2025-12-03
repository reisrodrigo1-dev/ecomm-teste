import {
	Tabs,
	TabsContent,
	TabsList,
	TabsTrigger,
} from "@/components/ui/animated-tabs";
import { cn } from "@/lib/utils";
import { Suspense, type ReactNode } from "react";

interface ICategoryTabs {
	mapItems: InternalCategory[];
	defaultValue: string | number;
	children: ({
		id,
		urlkey,
	}: {
		id: number;
		urlkey: string;
		itemsPerView?: number;
	}) => ReactNode;
	textColor?: string;
}

const CategoryTabs = ({
	textColor,
	mapItems,
	defaultValue,
	children,
}: ICategoryTabs) => {
	return (
		<Tabs
			defaultValue={defaultValue.toString()}
			className="col items-center px-3 sm:p-0"
		>
			{mapItems.length > 1 && (
				<TabsList className="flex h-auto max-w-[300px] flex-wrap items-center justify-center overflow-x-auto rounded-xl bg-white shadow-[0_15px_49px_-15px_rgba(0,0,0,0.89)] sm:w-max sm:rounded-full md:mx-auto md:max-w-none md:flex-nowrap">
					{mapItems.map((item) => (
						<TabsTrigger
							className="cursor-pointer rounded-full font-bold data-[state=active]:text-white sm:px-4 sm:py-3"
							key={item.id}
							value={item.id.toString()}
							data-color={item.colors?.primary}
						>
							{item.name}
						</TabsTrigger>
					))}
				</TabsList>
			)}
			{mapItems.map((item) => (
				<TabsContent
					forceMount
					key={item.id}
					value={item.id.toString()}
					className="hidden data-[state=active]:block"
				>
					<section className="col my-8 items-center justify-center gap-4">
						{(item.title || item.name) && (
							<h2
								className={cn(
									"my-6 font-bold text-muted-foreground text-xl md:text-3xl",
									textColor,
								)}
							>
								{item.title ?? item.name}
							</h2>
						)}
						<Suspense fallback={"Carregando..."}>
							{children({
								id: item.id,
								urlkey: item.categoryUrlKey,
								itemsPerView: item.itemsPerView,
							})}
						</Suspense>
					</section>
				</TabsContent>
			))}
		</Tabs>
	);
};

export { CategoryTabs };
