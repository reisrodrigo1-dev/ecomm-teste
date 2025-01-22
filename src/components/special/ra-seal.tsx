"use client";

import Script from "next/script";

const RaSeal = () => {
	return (
		<>
			<div id="ra-verified-seal" />
			<Script
				type="text/javascript"
				id="ra-embed-verified-seal"
				src="https://s3.amazonaws.com/raichu-beta/ra-verified/bundle.js"
				data-id="VGhWTUJYRUgycmRRUFFKVjptZXUtY3Vyc28="
				data-target="ra-verified-seal"
				data-model="2"
				defer
			/>
		</>
	);
};

export { RaSeal };
