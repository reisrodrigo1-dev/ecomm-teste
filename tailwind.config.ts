// import type { Config } from "tailwindcss";

// export default {
// 	darkMode: "class",
// 	content: [
// 		"./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
// 		"./src/components/**/*.{js,ts,jsx,tsx,mdx}",
// 		"./src/app/**/*.{js,ts,jsx,tsx,mdx}",
// 	],
// 	theme: {
// 		extend: {
// 			screens: {
// 				normal: "1440px",
// 			},
// 			// colors: {
// 			// 	background: "hsl(var(--background))",
// 			// 	foreground: "hsl(var(--foreground))",
// 			// 	courses: {
// 			// 		oab: "hsl(var(--oab))",
// 			// 		pos: "hsl(var(--pos))",
// 			// 		contests: "hsl(var(--contests))",
// 			// 		practical: "hsl(var(--practical))",
// 			// 	},
// 			// 	card: {
// 			// 		DEFAULT: "hsl(var(--card))",
// 			// 		foreground: "hsl(var(--card-foreground))",
// 			// 	},
// 			// 	popover: {
// 			// 		DEFAULT: "hsl(var(--popover))",
// 			// 		foreground: "hsl(var(--popover-foreground))",
// 			// 	},
// 			// 	primary: {
// 			// 		DEFAULT: "hsl(var(--primary))",
// 			// 		foreground: "hsl(var(--primary-foreground))",
// 			// 	},
// 			// 	secondary: {
// 			// 		DEFAULT: "hsl(var(--secondary))",
// 			// 		foreground: "hsl(var(--secondary-foreground))",
// 			// 	},
// 			// 	muted: {
// 			// 		DEFAULT: "hsl(var(--muted))",
// 			// 		foreground: "hsl(var(--muted-foreground))",
// 			// 	},
// 			// 	accent: {
// 			// 		DEFAULT: "hsl(var(--accent))",
// 			// 		foreground: "hsl(var(--accent-foreground))",
// 			// 		primary: "hsl(var(--accent-primary))",
// 			// 	},
// 			// 	destructive: {
// 			// 		DEFAULT: "hsl(var(--destructive))",
// 			// 		foreground: "hsl(var(--destructive-foreground))",
// 			// 	},
// 			// 	footer: "hsl(var(--footer))",
// 			// 	border: "hsl(var(--border))",
// 			// 	input: "hsl(var(--input))",
// 			// 	ring: "hsl(var(--ring))",
// 			// 	chart: {
// 			// 		"1": "hsl(var(--chart-1))",
// 			// 		"2": "hsl(var(--chart-2))",
// 			// 		"3": "hsl(var(--chart-3))",
// 			// 		"4": "hsl(var(--chart-4))",
// 			// 		"5": "hsl(var(--chart-5))",
// 			// 	},
// 			// },
// 			// borderRadius: {
// 			// 	lg: "var(--radius)",
// 			// 	md: "calc(var(--radius) - 2px)",
// 			// 	sm: "calc(var(--radius) - 4px)",
// 			// },
// 		},
// 	},

// 	plugins: [require("tailwindcss-animate")],
// } satisfies Config;


import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/components/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/app/**/*.{js,ts,jsx,tsx,mdx}",
	],
	theme: {
		extend: {
			animation: {
				"fill-slow": "fill 9s linear",
			},
			keyframes: {
				fill: {
					"0%": {
						width: "0%",
					},
					"100%": {
						width: "100%",
					},
				},
			},
			screens: {
				normal: "1440px",
			},
			colors: {
				background: "hsl(var(--background))",
				foreground: "hsl(var(--foreground))",
				course: {
					oab: "hsl(var(--oab))",
					pos: "hsl(var(--pos))",
					contests: "hsl(var(--contests))",
					practical: "hsl(var(--practical))",
				},
				card: {
					DEFAULT: "hsl(var(--card))",
					foreground: "hsl(var(--card-foreground))",
				},
				popover: {
					DEFAULT: "hsl(var(--popover))",
					foreground: "hsl(var(--popover-foreground))",
				},
				primary: {
					DEFAULT: "hsl(var(--primary))",
					foreground: "hsl(var(--primary-foreground))",
				},
				secondary: {
					DEFAULT: "hsl(var(--secondary))",
					foreground: "hsl(var(--secondary-foreground))",
				},
				muted: {
					DEFAULT: "hsl(var(--muted))",
					foreground: "hsl(var(--muted-foreground))",
				},
				accent: {
					DEFAULT: "hsl(var(--accent))",
					foreground: "hsl(var(--accent-foreground))",
					primary: "hsl(var(--accent-primary))",
				},
				destructive: {
					DEFAULT: "hsl(var(--destructive))",
					foreground: "hsl(var(--destructive-foreground))",
				},
				footer: "hsl(var(--footer))",
				border: "hsl(var(--border))",
				input: "hsl(var(--input))",
				ring: "hsl(var(--ring))",
				chart: {
					"1": "hsl(var(--chart-1))",
					"2": "hsl(var(--chart-2))",
					"3": "hsl(var(--chart-3))",
					"4": "hsl(var(--chart-4))",
					"5": "hsl(var(--chart-5))",
				},
			},
			borderRadius: {
				lg: "var(--radius)",
				md: "calc(var(--radius) - 2px)",
				sm: "calc(var(--radius) - 4px)",
			},
		},
	},
	safelist: [
		"bg-course-oab",
		"bg-course-pos",
		"bg-course-practical",
		"bg-course-contests",
	],
	plugins: [require("tailwindcss-animate")],
} satisfies Config;