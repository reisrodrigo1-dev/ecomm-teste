interface ProductCategory {
	CategoryProductId: number;
	CategoryId: number;
	ProductId: number;
	OrderInStore: number;
	CategoryName: string;
	ParentCategoryId: number;
	Product?: null | string;
	CryptId?: null | string;
	CompanyId?: null | string;
	InsertedBy: number;
	NumberOfRecords?: null | string;
	RecordNumber?: null | string;
	DateInserted: string | Date;
}
