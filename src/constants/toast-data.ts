const toastData = {
	generic: {
		error: "Algo deu errado.",
		success: "",
	},
	coupon: {
		success: "Cupom aplicado!",
		error: "Cupom indisponível.",
	},
	checkout: {
		success: "Pagamento concluido!",
		error: "Erro ao concluir pedido.",
	},
	cart: {
		error: {
			duplicateItem: "O produto já está no carrinho.",
			unlogged: "Faça login selecionar o item.",
			noItems: "O carrinho está vazio.",
		},
		success: "Produto adicionado ao carrinho!",
	},
	auth: {
		error: {
			invalidCredentials: "Credenciais inválidas.",
			unlogged: "Faça login para continuar.",
		},
		success: {
			login: "Login realizado com sucesso!",
		},
	},
};

export { toastData };
