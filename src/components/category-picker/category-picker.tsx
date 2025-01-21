"use client";
import { ProductIds } from "@/data/ids/products-ids";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Button } from "../ui/button";

const CategoryPicker = () => {
	const [category, setCategory] = useState<ProductIds>(ProductIds.CONT);

	const handleSetCategory = (id: ProductIds) => {
		setCategory(id);
	};
	return (
		<div className="flex w-full justify-evenly border border-black">
			<Button
				className={cn(
					category === ProductIds.CONT && "bg-[#3C098E] hover:bg-[#3C098E]/80",
					"",
				)}
				variant={"ghost"}
				onClick={() => handleSetCategory(ProductIds.CONT)}
				type="button"
			>
				Cont
			</Button>
			<Button
				className={cn()}
				onClick={() => handleSetCategory(ProductIds.OAB)}
			>
				Oab
			</Button>
			<Button
				className={cn()}
				onClick={() => handleSetCategory(ProductIds.OAB2)}
			>
				Oab2
			</Button>
			<Button
				className={cn()}
				onClick={() => handleSetCategory(ProductIds.POS)}
			>
				Pos
			</Button>
			<Button
				className={cn()}
				onClick={() => handleSetCategory(ProductIds.SIM)}
			>
				Simulados
			</Button>

			{category}
		</div>
	);
};

export { CategoryPicker };
