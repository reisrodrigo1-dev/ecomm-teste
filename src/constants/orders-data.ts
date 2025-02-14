const paymentMethodsById: Record<
	OperatorId,
	{ name: string; str: OperatorName }
> = {
	1: { name: "Pag Seguro", str: "Pagseguro" },
	2: { name: "PayPal", str: "PayPal" },
	3: { name: "Venda local", str: "Venda local" },
	4: { name: "Undefined", str: "Undefined" },
	5: { name: "Bling", str: "Bling" },
	6: { name: "IUGU", str: "IUGU" },
	7: { name: "Condição especial", str: "SpecialCondition" },
	8: { name: "PagarMe", str: "PagarMe" },
	9: { name: "Cartão de crédito", str: "PayPalBraintree" },
	10: { name: "Pix", str: "OpenPix" },
	11: { name: "Campanha", str: "Campanha" },
	12: { name: "Voucher de Crédito", str: "Voucher de Crédito" },
};

const paymentMethodsByName: Record<
	OperatorName,
	{ id: OperatorId; name: string }
> = {
	Pagseguro: { id: 1, name: "Pagseguro" },
	PayPal: { id: 2, name: "PayPal" },
	"Venda local": { id: 3, name: "Venda local" },
	Undefined: { id: 4, name: "Undefined" },
	Bling: { id: 5, name: "Bling" },
	IUGU: { id: 6, name: "IUGU" },
	SpecialCondition: { id: 7, name: "Condição especial" },
	PagarMe: { id: 8, name: "PagarMe" },
	PayPalBraintree: { id: 9, name: "Cartão de crédito" },
	OpenPix: { id: 10, name: "Pix" },
	Campanha: { id: 11, name: "Campanha" },
	"Voucher de Crédito": { id: 12, name: "Voucher de Crédito" },
};

const orderStatusById: Record<OrderStatusId, OrderStatus> = {
	1: "Em criação",
	2: "Pagamento Pendente",
	3: "Undefined",
	4: "Pago",
	5: "Cancelado",
};

const orderStatusByName: Record<OrderStatus, OrderStatusId> = {
	"Em criação": 1,
	"Pagamento Pendente": 2,
	Undefined: 3,
	Pago: 4,
	Cancelado: 5,
};

export {
	paymentMethodsById,
	paymentMethodsByName,
	orderStatusById,
	orderStatusByName,
};
