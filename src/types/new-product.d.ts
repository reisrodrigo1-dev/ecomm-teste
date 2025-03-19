interface NewProduct {
	Active: boolean;
	ApiEcommerceFrontEndTypes: number;
	Categories: Category[];
	Children: Product[];
	CommingSoon: boolean;
	CoordinatorName?: string | null;
	CourseCoordinatorUrl?: string | null;
	DateInserted: string;
	DateUpdated: string;
	Description?: string | null;
	DescriptionFileUrl?: string | null;
	LargeImageUrl: string;
	MetaDescription: string;
	MetaTitle: string;
	Name: string;
	OrderItemProductLevelId: number;
	Price: number;
	ProductEcommerceAttributes: string | JSON;
	ProductGroupId: number;
	ProductId: FrontendType;
	ProductImageDetailsUrl?: string | null;
	ProductModules?: Modules[];
	Selected: boolean;
	ShortDescription: string;
	SKU: string;
	SpecialPrice: number;
	Teachers: Teacher[];
}
