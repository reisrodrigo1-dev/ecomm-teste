"use client";
import { SearchIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import { Button } from "../ui/button";

const SearchBar = () => {
	const [query, setQuery] = useState("");
	const navigate = useRouter();
	const handleOnSubmit = (e: FormEvent) => {
		e.preventDefault();
		navigate.push(`/search?name=${encodeURIComponent(query)}`);
	};

	return (
		<form
			onSubmit={handleOnSubmit}
			name="search"
			id="search"
			className="peer -mr-5 flex items-center justify-center"
		>
			<label
				id="search-label"
				className="group peer z-20 flex size-[44px] items-center justify-end overflow-hidden rounded-full bg-white p-0.5 outline-accent-primary/65 transition-all duration-500 focus-within:w-[400px] focus-within:outline-2"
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
					className="aspect-square size-[40px] flex-none rounded-full bg-black hover:bg-black hover:opacity-75 disabled:opacity-100"
				>
					<SearchIcon
						size={20}
						className="text-white"
					/>
					<span className="sr-only">Botão de pesquisar</span>
				</Button>
			</label>
		</form>
	);
};

export { SearchBar };
