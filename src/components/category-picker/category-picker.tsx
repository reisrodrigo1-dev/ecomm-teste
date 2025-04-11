"use client";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Button } from "../ui/button";
import { CategoryIds } from "@/constants/categories-data";

const CategoryPicker = () => {
	const [category, setCategory] = useState<CategoryIds>(CategoryIds.CONT);

	const handleSetCategory = (id: CategoryIds) => {
		setCategory(id);
	};
	return (
		<div className="flex w-full justify-evenly border border-black">
			<Button
				className={cn(
					category === CategoryIds.CONT && "bg-[#3C098E] hover:bg-[#3C098E]/80",
					"",
				)}
				variant={"ghost"}
				onClick={() => handleSetCategory(CategoryIds.CONT)}
				type="button"
			>
				Cont
			</Button>
			<Button
				className={cn()}
				onClick={() => handleSetCategory(CategoryIds.OAB)}
			>
				Oab
			</Button>
			<Button
				className={cn()}
				onClick={() => handleSetCategory(CategoryIds.OAB_2)}
			>
				Oab2
			</Button>
			<Button
				className={cn()}
				onClick={() => handleSetCategory(CategoryIds.POS)}
			>
				Pos
			</Button>
			<Button
				className={cn()}
				onClick={() => handleSetCategory(CategoryIds.SIM)}
			>
				Simulados
			</Button>

			{category}
		</div>
	);
};

export { CategoryPicker };
