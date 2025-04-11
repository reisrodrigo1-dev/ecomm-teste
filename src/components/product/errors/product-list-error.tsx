import Link from "next/link";

const ProductListError = ({ error }: { error: Error | unknown }) => {
	console.error(error);
	return (
		<div className="col items-center gap-5">
			<div className="text-center">
				<p>Ocorreu um erro ao retornar os produtos</p>
				<p>tente novamente mais tarde ou contate o suporte.</p>
			</div>
			<Link
				prefetch
				href={"/central-de-ajuda"}
				className=" w-max rounded-lg bg-accent p-3 text-center font-bold text-accent-foreground transition-all duration-300 hover:bg-accent-foreground/10"
			>
				Ir para central de ajuda.
			</Link>
		</div>
	);
};

export { ProductListError };
