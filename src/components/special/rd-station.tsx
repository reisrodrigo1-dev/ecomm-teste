import Head from "next/head";
import Script from "next/script";

const RdStation = async () => {
	return (
		<div
			id="newsletter-advocacia-do-futuro-e0d03874f00e549c6eb6"
			className="z-0 *:rounded-lg"
		>
			<Script
				type="text/javascript"
				src="https://d335luupugsy2.cloudfront.net/js/rdstation-forms/stable/rdstation-forms.min.js"
			/>
			<Script
				strategy="lazyOnload"
				type="text/javascript"
			>
				{`new
				RDStationForms('newsletter-advocacia-do-futuro-e0d03874f00e549c6eb6',
				'UA-179162585-1').createForm();`}
			</Script>
		</div>
	);
};

export { RdStation };
