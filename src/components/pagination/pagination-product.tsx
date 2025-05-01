import {
	Pagination,
	PaginationContent,
	PaginationEllipsis,
	PaginationItem,
	PaginationLink,
	PaginationNext,
	PaginationPrevious,
} from "@/components/ui/pagination";

// Componente customizado de Paginação
const PaginationProduct = ({
	currentPage,
	totalPages,
	onPageChange,
}: {
	currentPage: number;
	totalPages: number;
	onPageChange: (page: number) => void;
}) => {
	// Função para gerar números de página
	const getPageNumbers = () => {
		const pages = [];
		const maxVisiblePages = 2;

		if (totalPages <= maxVisiblePages) {
			// Se temos poucas páginas, mostrar todas
			for (let i = 1; i <= totalPages; i++) {
				pages.push(i);
			}
		} else {
			// Sempre mostrar primeira página
			pages.push(1);

			// Calcular páginas do meio
			let startPage = Math.max(2, currentPage - 1);
			let endPage = Math.min(totalPages - 1, currentPage + 1);

			// Ajustar para mostrar pelo menos 3 páginas no meio
			if (startPage === 2) endPage = Math.min(totalPages - 1, 4);
			if (endPage === totalPages - 1) startPage = Math.max(2, totalPages - 3);

			// Adicionar elipses se necessário
			if (startPage > 2) pages.push(-1); // -1 representa elipses

			// Adicionar páginas do meio
			for (let i = startPage; i <= endPage; i++) {
				pages.push(i);
			}

			// Adicionar elipses finais se necessário
			if (endPage < totalPages - 1) pages.push(-2); // -2 representa elipses

			// Sempre mostrar última página
			pages.push(totalPages);
		}

		return pages;
	};

	const pageNumbers = getPageNumbers();

	// Função para processar o click de navegação
	const handleNavigationClick = (e: React.MouseEvent, pageNumber: number) => {
		e.preventDefault();
		onPageChange(pageNumber);
	};

	return (
		<Pagination className="mt-8">
			<PaginationContent className="flex-wrap">
				<PaginationItem>
					<PaginationPrevious
						href="#"
						onClick={(e) => handleNavigationClick(e, currentPage - 1)}
						className={`text-white border-white/20 hover:bg-white/10 ${currentPage === 1 ? "pointer-events-none opacity-50" : ""}`}
					/>
				</PaginationItem>

				{pageNumbers.map((pageNumber, index) =>
					pageNumber < 0 ? (
						// Renderizar elipses
						<PaginationItem key={`ellipsis-${pageNumber}`}>
							<PaginationEllipsis />
						</PaginationItem>
					) : (
						<PaginationItem key={pageNumber}>
							<PaginationLink
								href="#"
								onClick={(e) => handleNavigationClick(e, pageNumber)}
								isActive={currentPage === pageNumber}
								className={
									currentPage === pageNumber
										? "border-[#FFA500] bg-[#FFA500] hover:bg-[#FFA500]/80"
										: "border-white/20 text-white hover:bg-white/10"
								}
							>
								{pageNumber}
							</PaginationLink>
						</PaginationItem>
					),
				)}

				<PaginationItem>
					<PaginationNext
						href="#"
						onClick={(e) => handleNavigationClick(e, currentPage + 1)}
						className={`border-white/20 text-white hover:bg-white/10 ${currentPage === totalPages ? "pointer-events-none opacity-50" : ""}`}
					/>
				</PaginationItem>
			</PaginationContent>
		</Pagination>
	);
};

export { PaginationProduct };
