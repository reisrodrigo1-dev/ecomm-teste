import { CategoryIds, FrontendType } from "@/constants/categories-data";

const categoriesCont: Categories = {
	TRIBUNAIS: {
		id: CategoryIds.CONT_TRIB,
		name: "TRIBUNAIS E MP",
		categoryUrlKey: "concursos-publicos-tribunais---mp",
		frontendType: FrontendType.CONT,
		urlKey: "",
		colors: { primary: "bg-course-contests-primary" },
		title: "COMECE SEUS ESTUDOS AGORA!",
	},

	PROCURADORIAS: {
		id: CategoryIds.CONT_PROC,
		name: "PROCURADORIAS",
		categoryUrlKey: "concursos-publicos-procuradorias",
		frontendType: FrontendType.CONT,
		urlKey: "",
		colors: { primary: "bg-course-contests-primary" },
		title: "COMECE SEUS ESTUDOS AGORA!",
	},
	ENAM: {
		id: CategoryIds.CONT_ENAM,
		name: "ENAM",
		categoryUrlKey: "enam",
		frontendType: FrontendType.CONT,
		urlKey: "",
		colors: { primary: "bg-course-contests-primary" },
		title: "COMECE SEUS ESTUDOS AGORA!",
	},
	ASSINATURAS: {
		id: CategoryIds.CONT_ASS,
		name: "PLANOS DE ASSINATURA",
		categoryUrlKey: "concursos-publicos-planos-de-assinatura",
		frontendType: FrontendType.CONT,
		urlKey: "",
		colors: { primary: "bg-course-contests-primary" },
		title: "COMECE SEUS ESTUDOS AGORA!",
	},
} as const;

const contestVideos = [
	{
		id: 1,
		img: "https://campanhas.meucurso.com.br/thumb_concurso-04.jpg",
		link: "https://www.youtube.com/watch?v=nSVR91rlAwI&list=PLT4MVOUvZvO0XLUZsnxA1rwShVDyrIsF6&index=1",
	},
	{
		id: 2,
		img: "https://campanhas.meucurso.com.br/thumb_concurso-01.jpg",
		link: "https://www.youtube.com/watch?v=by-Kp_Y1Mqo&list=PLT4MVOUvZvO0XLUZsnxA1rwShVDyrIsF6&index=2",
	},
	{
		id: 3,
		img: "https://campanhas.meucurso.com.br/thumb_concurso-02.jpg",
		link: "https://www.youtube.com/watch?v=-enV_kmXR2s&list=PLT4MVOUvZvO0XLUZsnxA1rwShVDyrIsF6&index=3",
	},
	{
		id: 4,
		img: "https://campanhas.meucurso.com.br/thumb_concurso-03.jpg",
		link: "https://www.youtube.com/watch?v=Q_zqKeUbPhI&list=PLT4MVOUvZvO0XLUZsnxA1rwShVDyrIsF6&index=4",
	},
];

const contestCards: CourseCards[] = [
	{
		id: 1,
		name: "Concursos Assinaturas",
		url: "/categorias/concursos-publicos-planos-de-assinatura",
		image: "/courses/contest/capa_ASSINATURAS.png",
		imageMobile: "/courses/contest/mobile/capa_ASSINATURAS.png",
	},
	{
		id: 2,
		name: "Concursos Procuradorias",
		url: "/categorias/concursos-publicos-procuradorias",
		image: "/courses/contest/capa_PROCURADORIAS.png",
		imageMobile: "/courses/contest/mobile/capa_PROCURADORIAS.png",
	},
	{
		id: 3,
		name: "Concursos Tribunais",
		url: "/categorias/concursos-publicos-tribunais-e-mp",
		image: "/courses/contest/capa_TRIBUNAIS.png",
		imageMobile: "/courses/contest/mobile/capa_TRIBUNAIS.png",
	},
	{
		id: 4,
		name: "Concursos ENAM",
		url: "/pagina-enam",
		image: "/courses/contest/capa_ENAM.png",
		imageMobile: "/courses/contest/mobile/capa_ENAM.png",
	},
];

const categoryEnumCONT = [
	categoriesCont.TRIBUNAIS,
	categoriesCont.PROCURADORIAS,
	categoriesCont.ENAM,
	categoriesCont.ASSINATURAS,
];

export { categoryEnumCONT, contestVideos, contestCards };
