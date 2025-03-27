interface Product {
	Active: boolean;
	ProductLeadCapture: { Active: boolean };
	ApiEcommerceFrontEndTypes: number;
	Categories: Category[];
	Children: ProductChildren[];
	CommingSoon: boolean;
	CoordinatorName?: string | null;
	CourseCoordinatorUrl?: string | null;
	DateInserted: string;
	URLKey: string;
	DateUpdated: string;
	Description?: string | null;
	DescriptionFileUrl?: string | null;
	LargeImageUrl: string;
	SmallImageUrl: string;
	MetaDescription: string;
	MetaTitle: string;
	Name: string;
	OrderItemProductLevelId: number;
	Price: number;
	ProductEcommerceAttributes: string | JSON;
	ProductGroupId: number;
	ProductId: number;
	ProductImageDetailsUrl?: string | null;
	ProductModules?: Modules[];
	Selected: boolean;
	ShortDescription: string;
	SKU: string;
	SpecialPrice: number;
	Teachers: Teacher[];
	OrderItemId: number
}
