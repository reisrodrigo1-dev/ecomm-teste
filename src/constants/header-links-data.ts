import { meuCursoLinks } from "@/constants/links";

interface HeaderLink {
  id: number;
  link: string;
  text: string;
  bold: boolean;
  target: "_self" | "_blank";
}

const headerLinks: HeaderLink[] = [
  {
    id: 1,
    link: "/adv-do-futuro",
    text: "Advocacia do Futuro",
    bold: true,
    target: "_self",
  },
  {
    id: 2,
    link: "/sobre",
    text: "Sobre Nós",
    bold: false,
    target: "_self",
  },
  {
    id: 3,
    link: "/eventos",
    text: "Eventos Gratuitos",
    bold: false,
    target: "_self",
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
