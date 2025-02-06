interface BlogPost {
	id: number;
	image: string;
	date: Date;
	date_gmt: Date;
	guid: {
		rendered: string;
	};
	modified: Date;
	modified_gmt: Date;
	slug: string;
	status: string;
	type: "post" | string;
	link: string;
	title: {
		rendered: string;
	};
	content: {
		rendered: string;
		protected: boolean;
	};
	excerpt: {
		rendered: string;
		protected: string;
	};
	author: number;
	featured_media: number;
	comment_status: string;
	ping_status: string;
	sticky: boolean;
	template: string;
	format: string;
	meta: {
		footnotes: string;
	};
	categories: number[];
	tags: string[];
	_links: {
		"wp:featuredmedia": [
			{
				embeddable: boolean;
				href: string;
			},
		];
	};
}
