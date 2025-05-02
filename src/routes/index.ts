const PROTECTED_ROUTES = ["/pagamento", "/carrinho"];
const REQUIRED_ORDER_ID_ROUTES = ["/carrinho", "/pagamento"];

const REDIRECT_ROUTES: Redirect[] = [
	{
		FromUrl: "/cursos/atualizacao-e-pratica",
		ToUrl: "/adv-do-futuro",
	},
	{
		FromUrl: "/categorias/professor-market-place",
		ToUrl: "/professor",
	},
	{
		FromUrl: "/categorias/concursos-publicos-defensoria-publica",
		ToUrl: "/defensorias-publicas",
	},
	{
		FromUrl: "/cursos/livraria",
		ToUrl: "/categorias/livraria",
	},
];

export { PROTECTED_ROUTES, REQUIRED_ORDER_ID_ROUTES, REDIRECT_ROUTES };
