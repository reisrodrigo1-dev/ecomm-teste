const formatCardNumber = (value: string) => {
	const numbers = value.replace(/\D/g, "");
	return numbers.replace(/(\d{4})/g, "$1 ").trim();
};

export { formatCardNumber };
