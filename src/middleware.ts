import { auth } from "@/auth";
import { PROTECTED_ROUTES, REQUIRED_ORDER_ID_ROUTES } from "@/routes";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export default auth(async (req) => {
	const isLoggedIn = !!req.auth;
	const { nextUrl } = req;

	const cookieStore = await cookies();
	const orderIdCookie = cookieStore.get("order-id");

	const orderId = orderIdCookie ? JSON.parse(orderIdCookie.value) : null;

	const isPrivateRoute = PROTECTED_ROUTES.includes(nextUrl.pathname);
	const isRequiredOrder = REQUIRED_ORDER_ID_ROUTES.includes(nextUrl.pathname);

	if (!orderId && isRequiredOrder) {
		return NextResponse.redirect(new URL("/", nextUrl));
	}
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
