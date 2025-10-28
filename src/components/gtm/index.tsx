import Script from "next/script";

export const GTMBody = () => {
	return (
		<noscript>
			{/* biome-ignore lint/a11y/useIframeTitle: <explanation> */}
			<iframe
				src="https://www.googletagmanager.com/ns.html?id=GTM-5FH2PFTH"
				height="0"
				width="0"
				className="invisible hidden"
			/>
		</noscript>
	);
};

export const GTMHead = () => {
	return (
		<Script>{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start': 
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0], 
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src= 
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f); 
})(window,document,'script','dataLayer','GTM-5FH2PFTH');`}</Script>
	);
};
