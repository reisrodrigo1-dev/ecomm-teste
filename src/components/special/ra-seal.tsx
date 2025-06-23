"use client";

import { useEffect } from "react";

const RaSeal = () => {
	useEffect(() => {
		const existingScript = document.getElementById("ra-embed-verified-seal");
		if (!existingScript) {
			const script = document.createElement("script");
			script.type = "text/javascript";
			script.id = "ra-embed-verified-seal";
			script.src = "https://s3.amazonaws.com/raichu-beta/ra-verified/bundle.js";
			script.setAttribute("data-id", "VGhWTUJYRUgycmRRUFFKVjptZXUtY3Vyc28=");
			script.setAttribute("data-target", "ra-verified-seal");
			script.setAttribute("data-model", "2");
			script.async = true;

			document.body.appendChild(script);
		}
	}, []);

	return (
		<div
			id="ra-verified-seal"
			className="z-0 *:rounded-lg"
		/>
	);
};

export { RaSeal };
