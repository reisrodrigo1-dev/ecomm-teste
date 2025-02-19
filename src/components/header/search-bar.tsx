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
			className="flex w-full max-w-[670px] items-center justify-center"
		>
			<label className="flex h-11 flex-1 cursor-text items-center gap-3 rounded-full border border-gray-400/45 p-1 px-[14px] text-sm focus-within:ring-2 focus-within:ring-red-700 hover:border-red-700/40 ">
				<Button
					type="submit"
					variant={"ghost"}
					className="p-0 hover:bg-transparent"
					disabled={!query}
				>
					<h2>
						<SearchIcon
							size={20}
							className="text-gray-400/60"
						/>
						<span className="sr-only">Botão de pesquisar</span>
					</h2>
				</Button>
				<input
					className="flex bg-transparent outline-hidden w-full"
					placeholder="Pesquisar..."
					name="search"
					id="search"
					value={query}
					onChange={(e) => setQuery(e.target.value)}
				/>
			</label>
		</form>
	);
};

export { SearchBar };
