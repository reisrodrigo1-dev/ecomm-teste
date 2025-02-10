interface AmbassorList {
	regionId: number;
	regionName:
		| "Norte"
		| "Nordeste"
		| "Sudeste"
		| "Sul"
		| "Centro-Oeste"
		| "Consultores";
	ambassors: Ambassor[];
}
