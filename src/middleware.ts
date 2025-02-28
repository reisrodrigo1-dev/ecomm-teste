import { auth } from "@/auth";
import { PROTECTED_ROUTES } from "@/routes";
import { NextResponse } from "next/server";

export default auth((req) => {
	const isLoggedIn = !!req.auth;
	const { nextUrl } = req;

	const isPrivateRoute = PROTECTED_ROUTES.includes(nextUrl.pathname);

	if (isPrivateRoute && !isLoggedIn) {
		return NextResponse.redirect(new URL("/", nextUrl));
	}
});

export const config = {
	matcher: [
		// Skip Next.js internals and all static files, unless found in search params
		"/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
		// Always run for API routes
		"/(api|trpc)(.*)",
	],
};
