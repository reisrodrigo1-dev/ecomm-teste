import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	reactStrictMode: process.env.NODE_ENV === "development",
	output: "standalone",
	logging: {
		incomingRequests: true,

		fetches: {
			fullUrl: true,
		},
	},

	images: {
		qualities: [25, 50, 75, 100],
		remotePatterns: [
			{
				protocol: "https",
				hostname: "*",
			},
			{
				protocol: "https",
				hostname: "**meucurso.com.br*",
			},
			{
				protocol: "http",
				hostname: "**meucurso.com.br*",
			},
			{
				protocol: "https",
				hostname: "api.openpix.com.br",
			},
		],
	},
};

export default nextConfig;
