interface Order {
	OrderId: number;
	OrderDate: string;
	CustomerId: number;
	StudentId: number;
	CPF: string;
	FirstName: string;
	LastName: string;
	FullName: string;
	Email: string;
	MainPhone: string;
	Price: number;
	DiscountAmount: number;
	Status: string;
	Items: OrderProduct[];
}
