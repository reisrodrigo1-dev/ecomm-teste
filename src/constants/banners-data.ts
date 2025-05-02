enum BannerId {
	HOME = 1,
	OAB1 = 5,
	OAB2 = 6,
	CONT = 7,
	PRACT = 8,
	POS = 9,
	FIRST_STEPS = 10,
	TEACHERS = 11,
	LIBRARY = 12,
	EVENT = 13,
	OAB = 14,
	PASSEI = 15,
	CONGRESS = 18,
	ADV_DO_FUTURO = 18,
	DEFENSORIA = 20,
}

const SIZE_BANNER = {
	DESKTOP: {
		width: 1840,
		height: 600,
	},
	MOBILE: {
		height: 450,
		width: 450,
	},
} as const;

export { BannerId, SIZE_BANNER };
