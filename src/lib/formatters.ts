const formatCardNumber = (value: string) => {
	const numbers = value.replace(/\D/g, "");
	return numbers.replace(/(\d{4})/g, "$1 ").trim();
};

const formatDate = (value: string) => {
	const numbers = value.replace(/\D/g, "");
	return numbers.replace(/(\d{2})(\d{2})/, "$1/$2").trim();
};

const formatDocument = (value: string) => {
	const numbers = value.replace(/\D/g, "");

	switch (true) {
		case numbers.length <= 3:
			return numbers;
		case numbers.length <= 6:
			return numbers.replace(/^(\d{3})(\d+)/, "$1.$2");
		case numbers.length <= 9:
			return numbers.replace(/^(\d{3})(\d{3})(\d+)/, "$1.$2.$3");

		default:
			return numbers
				.replace(/^(\d{3})(\d{3})(\d{3})(\d+)/, "$1.$2.$3-$4")
				.slice(0, 14);
	}
};

const formatCEP = (value: string) => {
	const numericValue = value.replace(/\D/g, "");

	const limitedValue = numericValue.slice(0, 8);

	if (limitedValue.length <= 5) return limitedValue;

	return `${limitedValue.slice(0, 5)}-${limitedValue.slice(5)}`;
};

export { formatCardNumber, formatDate, formatDocument, formatCEP };
