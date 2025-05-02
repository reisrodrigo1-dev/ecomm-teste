import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
	return {
		rules: {
			userAgent: "*",
			allow: "/",
			disallow: [
				" /Scripts/",
				"/Account/",
				"/CheckEmail/",
				"/NewPassword/",
				"/Register/",
				"/page/",
				"/marketplace/index/",
			],
		},
		sitemap: "https://www.meucurso.com.br/sitemap.xml",
	};
}
