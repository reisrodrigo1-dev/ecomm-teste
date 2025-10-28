"use client";

import { useEffect } from "react";

const RdStation = () => {
	useEffect(() => {
		const script = document.createElement("script");
		script.src =
			"https://d335luupugsy2.cloudfront.net/js/rdstation-forms/stable/rdstation-forms.min.js";
		script.async = true;
		script.onload = () => {
			if (window.RDStationForms) {
				new window.RDStationForms(
					"newsletter-advocacia-do-futuro-e0d03874f00e549c6eb6",
					"UA-179162585-1",
				).createForm();
			}
		};
		document.body.appendChild(script);
	}, []);

	return (
		<div
			id="newsletter-advocacia-do-futuro-e0d03874f00e549c6eb6"
			className="z-0 *:rounded-lg"
		/>
	);
};

export { RdStation };
