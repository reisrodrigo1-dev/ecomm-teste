interface ChildrenRequest {
	Qty: number;
	SKU: string;
	Selected: boolean;
}

interface CartProductRequest {
	Qty: number;
	Children: ChildrenRequest[];
	SKU: string;
	Selected: boolean;
}
