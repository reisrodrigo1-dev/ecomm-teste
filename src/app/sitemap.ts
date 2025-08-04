import type { MetadataRoute } from "next";

const BASE_URL = "https://meucurso.com.br";

export default function sitemap(): MetadataRoute.Sitemap {
	return [
		{
			url: `${BASE_URL}/`,
			priority: 1,
		},
		{
			url: `${BASE_URL}/cursos/concursos-publicos`,
			changeFrequency: "weekly",
			priority: 0.5,
		},
		{
			url: `${BASE_URL}/cursos/cursos-oab-1fase`,
			changeFrequency: "weekly",
			priority: 0.5,
		},
		{
			url: `${BASE_URL}/cursos/pos-graduacao`,
			changeFrequency: "weekly",
			priority: 0.5,
		},
		{
			url: `${BASE_URL}/cursos/oab-2-fase`,
			changeFrequency: "weekly",
			priority: 0.5,
		},
		{
			url: `${BASE_URL}/carrinho`,
			changeFrequency: "weekly",
			priority: 0.5,
		},
		{
			url: `${BASE_URL}/pagamento`,
			changeFrequency: "weekly",
			priority: 0.5,
		},
		{
			url: `${BASE_URL}/adv-do-futuro`,
			changeFrequency: "weekly",
			priority: 0.5,
		},
		{
			url: `${BASE_URL}/central-de-ajuda`,
			changeFrequency: "yearly",
			priority: 0.1,
		},
		{
			url: `${BASE_URL}/embaixadores`,
			changeFrequency: "monthly",
			priority: 0.3,
		},
		{
			url: `${BASE_URL}/eventos`,
			changeFrequency: "monthly",
			priority: 0.3,
		},
		{
			url: `${BASE_URL}/livraria`,
			changeFrequency: "monthly",
			priority: 0.3,
		},
		{
			url: `${BASE_URL}/produtos/`,
			changeFrequency: "monthly",
			priority: 0.3,
		},
	];
}
