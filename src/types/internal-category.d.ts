interface InternalCategory {
	id: number;
	name: string;
	title?: string;
	gradient?: string;
	color?: string;
	urlKey: string;
	categoryUrlKey: string;
	frontendType: number;
	courseUrl?: string;
	active?: boolean;
	itemsPerView?: number;
}
