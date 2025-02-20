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

export { formatCardNumber, formatDate, formatDocument };
