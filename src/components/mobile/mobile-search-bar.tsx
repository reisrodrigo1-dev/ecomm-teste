"use client";
import { Button } from "@/components/ui/button";
import { MagnifyingGlass } from "@phosphor-icons/react";
import { SearchIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

interface MobileSearchBarProps {}

const MobileSearchBar = (props: MobileSearchBarProps) => {
	const [query, setQuery] = useState("");
	const navigate = useRouter();
	const handleOnSubmit = (e: FormEvent) => {
		e.preventDefault();
		navigate.push(`/search?q=${encodeURIComponent(query)}`);
	};

	return (
		<form
			onSubmit={handleOnSubmit}
			name="search"
			id="search"
			className="peer absolute flex items-center justify-center"
		>
			<label
				id="search-label"
				className="group peer absolute right-0 z-20 flex size-[44px] items-center justify-end overflow-hidden rounded-full bg-white p-1 outline-accent-primary transition-width duration-500 focus-within:w-[300px] focus-within:outline-2"
			>
				<input
					className="mx-4 flex-auto text-black outline-none"
					placeholder="Pesquisar..."
					value={query}
					onChange={(e) => setQuery(e.target.value)}
				/>
				<Button
					type="submit"
					disabled={!query}
					variant={"ghost"}
					className="flex w-full items-center rounded-full"
					asChild
				>
					<div>
						<SearchIcon
							size={20}
							className=""
						/>
						<span className="sr-only">Botão de pesquisar</span>
					</div>
				</Button>
			</label>
		</form>
	);
};

export { MobileSearchBar, type MobileSearchBarProps };
