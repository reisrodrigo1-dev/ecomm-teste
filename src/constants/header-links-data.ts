import { meuCursoLinks } from "@/constants/links";

interface HeaderLink {
	id: number;
	link: string;
	text: string;
	bold: boolean;
	target: "self" | "_blank";
}

const headerLinks: HeaderLink[] = [
	{
		id: 1,
		link: "/adv-do-futuro",
		text: "Advocacia do Futuro",
		bold: true,
		target: "self",
	},
	{
		id: 2,
		link: "/embaixadores",
		text: "Embaixadores",
		bold: false,
		target: "self",
	},
	{
		id: 3,
		link: "/eventos",
		text: "Eventos Gratuitos",
		bold: false,
		target: "self",
	},
	{
		id: 4,
		link: meuCursoLinks.blog,
		text: "Blog",
		bold: false,
		target: "_blank",
	},
];

export { headerLinks };
