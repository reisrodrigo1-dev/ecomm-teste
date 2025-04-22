interface AddressRegisterRequest {
	CustomerId: number | string;
	StudentId: number;
	AddressTypeId: number;
	FirstName: string;
	LastName: string;
	AddressLine1: string;
	CityId: string;
	PostalCode: string;
	MainAddress: boolean;
	Number: string;
	Complement?: string;
	District: string;
	Active: boolean;
}
