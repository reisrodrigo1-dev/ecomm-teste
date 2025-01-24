import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	reactStrictMode: process.env.NODE_ENV === "development",
	// output: "standalone",
	images: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: "*meucurso.com.br*",
			},
		],
	},

};

export default nextConfig;
