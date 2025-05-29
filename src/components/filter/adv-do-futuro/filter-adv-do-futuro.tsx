"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback, useMemo, useState } from "react";
import { useForm } from "react-hook-form";

import {
	categoriesFilter,
	subCategoriesFilter,
} from "@/constants/adv-do-futuro-data";

import { FilterProductCard } from "@/components/filter/adv-do-futuro/filter-product-card";
import { PaginationProduct } from "@/components/pagination/pagination-product";
import { Checkbox } from "@/components/ui/checkbox";
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
} from "@/components/ui/form";
import {
	type FilterSchema,
	filterValidation,
} from "@/lib/validation/filter-validation";

const PRODUCTS_PER_PAGE = 6; // Definir quantos produtos por página

export const AdvDoFuturoFilter = ({ items }: { items: ProductList[][] }) => {
	const [attProducts, posProducts, stepProducts] = items;
	const [currentPage, setCurrentPage] = useState(1);

	const [products] = useState([
		{ ...categoriesFilter[0], qty: attProducts.length, products: attProducts },
		{ ...categoriesFilter[1], qty: posProducts.length, products: posProducts },
		{
			...categoriesFilter[2],
			qty: stepProducts.length,
			products: stepProducts,
		},
	]);

	const form = useForm<FilterSchema>({
		resolver: zodResolver(filterValidation),
		defaultValues: {
			categories: categoriesFilter.map((cat) => ({
				...cat,
			})),
			subcategories: subCategoriesFilter.map((sub) => ({
				...sub,
				selected: false,
			})),
		},
	});

	const handleCategoryChange = useCallback(
		(value: string, checked: boolean) => {
			const updated = form
				.getValues("categories")
				.map((cat) =>
					cat.value === value ? { ...cat, selected: checked } : cat,
				);
			form.setValue("categories", updated);
			setCurrentPage(1); // Resetar para primeira página quando filtros mudam
		},
		[form],
	);

	const handleSubcategoryChange = useCallback(
		(value: string, checked: boolean) => {
			const updated = form
				.getValues("subcategories")
				.map((sub) =>
					sub.value === value ? { ...sub, selected: checked } : sub,
				);
			form.setValue("subcategories", updated);
			setCurrentPage(1); // Resetar para primeira página quando filtros mudam
		},
		[form],
	);

	const selectedCategories = form
		.watch("categories")
		.filter((cat) => cat.selected);

	const selectedSubcategories = form
		.watch("subcategories")
		.filter((sub) => sub.selected);

	const filteredProducts = useMemo(() => {
		return (
			products
				// Filtra pelas categorias selecionadas ou mostra todas se nenhuma estiver selecionada
				.filter(
					(item) =>
						selectedCategories.length === 0 ||
						selectedCategories.some((cat) => cat.value === item.value),
				)
				.flatMap((productCategory) => {
					return (
						productCategory.products
							// Filtra pelas subcategorias selecionadas ou mostra todas se nenhuma estiver selecionada
							.filter((product) => {
								// Se não há subcategorias selecionadas, mostre todos os produtos
								if (selectedSubcategories.length === 0) {
									return true;
								}

								// Verifica se qualquer categoria do produto corresponde a uma subcategoria selecionada
								return product.Categories.some((category) =>
									selectedSubcategories.some((sub) =>
										category.CategoryName.toLocaleLowerCase().includes(
											sub.value.toLowerCase(),
										),
									),
								);
							})
					);
				})
		);
	}, [products, selectedCategories, selectedSubcategories]);

	// Calculando o total de páginas
	const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);

	// Obtendo produtos da página atual
	const currentProducts = filteredProducts.slice(
		(currentPage - 1) * PRODUCTS_PER_PAGE,
		currentPage * PRODUCTS_PER_PAGE,
	);

	// Função para mudar de página
	const handlePageChange = (pageNumber: number) => setCurrentPage(pageNumber);

	return (
		<div className="flex w-full flex-col items-start justify-center gap-10 text-white">
			<div className="flex w-full items-start justify-center gap-20">
				<section className="w-1/6">
					<Form {...form}>
						<div className="mb-4 flex flex-col gap-2">
							{products.map((item) => (
								<FormField
									key={item.value}
									control={form.control}
									name="categories"
									render={() => (
										<FormItem className="flex items-center space-x-2">
											<FormControl>
												<Checkbox
													checked={
														!!form
															.watch("categories")
															.find((cat) => cat.value === item.value)?.selected
													}
													onCheckedChange={(checked) =>
														handleCategoryChange(item.value, !!checked)
													}
													className="border-white/20 data-[state=checked]:border-[#FFA500]"
													bgColor="bg-[#FFA500]"
												/>
											</FormControl>
											<FormLabel className="cursor-pointer">
												{item.title} ({item.qty})
											</FormLabel>
										</FormItem>
									)}
								/>
							))}
						</div>
						<hr className="my-4" />
						<div className="flex flex-col gap-2">
							{subCategoriesFilter.map((item) => (
								<FormField
									key={item.value}
									control={form.control}
									name="subcategories"
									render={() => (
										<FormItem className="flex items-center space-x-2">
											<FormControl>
												<Checkbox
													className="border-white/20 data-[state=checked]:border-[#FFA500]"
													bgColor="bg-[#FFA500]"
													checked={
														!!form
															.watch("subcategories")
															.find((sub) => sub.value === item.value)?.selected
													}
													onCheckedChange={(checked) =>
														handleSubcategoryChange(item.value, !!checked)
													}
												/>
											</FormControl>
											<FormLabel className="cursor-pointer">
												{item.title}
											</FormLabel>
										</FormItem>
									)}
								/>
							))}
						</div>
					</Form>
				</section>

				<section className="flex basis-4/6 flex-wrap gap-5">
					{currentProducts.length > 0 &&
						currentProducts.map((product) => (
							<FilterProductCard
								key={product.SKU}
								product={product}
							/>
						))}

					{currentProducts.length <= 0 && (
						<div className="flex w-full justify-center py-10">
							<p className="text-lg">
								Nenhum produto encontrado com os filtros selecionados.
							</p>
						</div>
					)}

					{filteredProducts.length > 0 && (
						<div className="col w-full justify-center">
							<PaginationProduct
								currentPage={currentPage}
								totalPages={totalPages}
								onPageChange={handlePageChange}
							/>
							<div className="mt-2 text-center text-sm text-white/70">
								Mostrando {Math.min(PRODUCTS_PER_PAGE, currentProducts.length)}{" "}
								de {filteredProducts.length} produtos
							</div>
						</div>
					)}
				</section>
			</div>
		</div>
	);
};
