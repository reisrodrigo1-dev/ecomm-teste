interface SkuProps {
	SKU: string;
}

const Sku = ({ SKU }: SkuProps) => {
	return <i className="font-thin text-xs">SKU: {SKU}</i>;
};

export { Sku, type SkuProps };
