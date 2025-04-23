interface AddressDetailsResponse {
	cep: string;
	logradouro: string;
	complemento: string;
	bairro: string;
	localidade: string;
	CityId: number;
	City: City
	uf: string;
	StateId: number;
	State: State
	ibge: string;
	gia: string;
	ddd: string;
	siafi: string;
	Erro: null;
}
