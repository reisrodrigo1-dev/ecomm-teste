/**
 * @deprecated due to new implements of Ecommerce specific endpoints.
 */
interface OldProduct {
	ApiEcommerceFrontEndTypes: number;
	CampaignApplied?: any;
	CampaignId?: number | null;
	Categories: Category[];
	CategoryProducts?: CategoryProduct[];
	Children: Product[];
	ClassSchedule?: any;
	CommingSoon: boolean;
	CoordinatorName?: string | null;
	CourseCoordinatorUrl?: string | null;
	DateInserted: string;
	DateUpdated: string;
	Description?: string | null;
	DescriptionFileUrl?: string | null;
	EndDate?: any | null;
	InStock: boolean;
	LargeImageUrl: string;
	MetaDescription: string;
	MetaTitle: string;
	Modules?: any;
	Name: string;
	Online?: any;
	Order?: any | null;
	OrderItemId: number;
	OrderItemProductLevelId: number;
	ParentOrderItemId: number;
	Price: number;
	ProductAreas: any[];
	ProductEcommerceAttributes: string | JSON;
	ProductGroupId: number;
	ProductId: FrontendType;
	ProductImageDetailsUrl?: string | null;
	ProductLeadCapture?: any;
	ProductModules: any[];
	ProductName: string;
	ProductParentSku?: string | null;
	ProductTypeId: number;
	ProductVideoClasses: any[];
	Selected: boolean;
	ShortDescription: string;
	SKU: string;
	SmallImageUrl: string;
	SpecialPrice: number;
	StartDate?: any | null;
	Teachers: Teacher[];
	UnitsQuantity?: any;
	URLKey: string;
	VideoTag?: string | null;
}
