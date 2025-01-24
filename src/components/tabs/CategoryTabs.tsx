import {
	Tabs,
	TabsContent,
	TabsList,
	TabsTrigger,
} from "@/components/ui/animated-tabs";

import type { ReactNode } from "react";
import {
	Sheet,
	SheetContent,
	SheetDescription,
	SheetTitle,
	SheetTrigger,
} from "../ui/sheet";

interface MappingItems {
	id: number;
	name: string;
	title: string;
	color: string;
}

interface ICategoryTabs {
	mapItems: MappingItems[];
	defaultValue: string;
	children: (id: number) => ReactNode;
}

const CategoryTabs = ({ mapItems, defaultValue, children }: ICategoryTabs) => {
	return (
		<Tabs defaultValue={defaultValue}>
			<TabsList className="mx-auto flex w-max items-center rounded-full bg-white shadow-[0_15px_49px_-15px_rgba(0,0,0,0.89)] data-[state=active]:text-background">
				{mapItems.map((item) => (
					<TabsTrigger
						className="cursor-pointer px-4 py-3 font-bold"
						key={item.id}
						value={item.id.toString()}
						data-color={item.color}
					>
						{item.name}
					</TabsTrigger>
				))}
			</TabsList>

			<Sheet>
				<SheetTrigger>teste</SheetTrigger>
				<SheetContent>
					<SheetTitle>asdaa</SheetTitle>
					<SheetDescription>cuzinho</SheetDescription>
					sexo
				</SheetContent>
			</Sheet>

			{mapItems.map((item) => (
				<TabsContent
					forceMount
					key={item.id}
					value={item.id.toString()}
					className="hidden data-[state=active]:block"
				>
					<section className="col my-8 items-center justify-center gap-4">
						<h2 className="my-6 font-bold text-3xl text-muted-foreground">
							{item.title}
						</h2>
						{children(item.id)}
					</section>
				</TabsContent>
			))}
		</Tabs>
	);
};

export { CategoryTabs };
