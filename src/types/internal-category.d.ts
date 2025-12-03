interface InternalCategory {
	id: number;
	name: string;
	title?: string;
	colors?: {
		primary?: string;
		gradient?: string;
		secondary?: string;
		teacher?: string;
	};
	urlKey: string;
	categoryUrlKey: string;
	frontendType: number;
	courseUrl?: string;
	active?: boolean;
	itemsPerView?: number;
}
