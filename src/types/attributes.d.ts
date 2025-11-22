type PlainAttributes =
	| { TextAttributeOne: string; ValueAttributeOne: string }
	| { TextAttributeTwo: string; ValueAttributeTwo: string }
	| { TextAttributeThree: string; ValueAttributeThree: string }
	| { TextAttributeFour: string; ValueAttributeFour: string }
	| { TextAttributeFive: string; ValueAttributeFive: string }
	| { TextAttributeSix: string; ValueAttributeSix: string };

interface Attributes {
	title: string;
	value: string;
}
