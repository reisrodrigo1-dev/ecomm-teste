interface ProductChildren {
	ProductGroupChildId: number;
	ProductParentSku: string;
	ProductChildSku: string;
	Qty: number;
	Price: number;
	SpecialPrice: number;
	Name: string;
	Description?: string
	ShortDescription?: string
	ProductGroupId: number;
	Selected: boolean;
	SKU: string;
	ProductId: string;
	Children: ProductChildren[]
}
