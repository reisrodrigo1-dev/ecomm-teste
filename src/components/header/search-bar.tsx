import { SearchIcon } from "lucide-react";

const SearchBar = () => {
	return (
		<label
			className="flex h-11 max-w-2xl flex-1 items-center gap-3 rounded-3xl
		 				border-[1px] border-gray-400/45 
		 				p-1 px-[14px] text-sm 
						cursor-pointer
						focus-within:border-red-700
						hover:border-2 hover:border-red-700"
		>
			<SearchIcon className="text-gray-400/60" />
			<input
				className="flex outline-none"
				placeholder="Pesquisar..."
			/>
		</label>
	);
};

export { SearchBar };
