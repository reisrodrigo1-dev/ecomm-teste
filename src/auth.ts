import NextAuth from "next-auth";
import authConfig from "./auth.config";

export const { handlers, signIn, signOut, auth } = NextAuth({
	session: {
		strategy: "jwt",
		maxAge: 2 * 60 * 60, // 2 hours
		updateAge: 1 * 60 * 60, // 1 hours
	},
	...authConfig,
});
