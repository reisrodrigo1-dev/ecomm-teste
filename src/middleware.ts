import { auth } from "@/auth";
import {
	PROTECTED_ROUTES,
	REDIRECT_ROUTES,
	REQUIRED_ORDER_ID_ROUTES,
} from "@/routes";
import { getRedirect } from "@/services/service-redirect";
import { createId } from "@paralleldrive/cuid2";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export default auth(async (req) => {
	const isLoggedIn = !!req.auth;
	const { nextUrl } = req;
	const cookiesStore = await cookies();
	const orderId = cookiesStore.get("order-id")?.value;
	const searchCookieId = cookiesStore.get("search-cookie-id")?.value;
	const requestHeaders = new Headers(req.headers);

	requestHeaders.set("x-pathname", req.nextUrl.pathname);

	if (!searchCookieId) {
		const cookieId = createId();
		cookiesStore.set({ name: "search-cookie-id", value: cookieId });
	}

	const redirects = await getRedirect();

	const redirectLocal = REDIRECT_ROUTES.find(
		(r) => nextUrl.pathname === r.FromUrl,
	);
	const redirect = redirects.find((r) => nextUrl.pathname === r.FromUrl);

	const isCheckoutRoute = REQUIRED_ORDER_ID_ROUTES.includes(nextUrl.pathname);
	const isPrivateRoute = PROTECTED_ROUTES.includes(nextUrl.pathname);

	if (redirect) return NextResponse.redirect(new URL(redirect.ToUrl, nextUrl));

	if (redirectLocal)
		return NextResponse.redirect(new URL(redirectLocal.ToUrl, nextUrl));

	if (isCheckoutRoute && !orderId)
		return NextResponse.redirect(new URL("/", nextUrl));

	if (isPrivateRoute && !isLoggedIn)
		return NextResponse.redirect(new URL("/", nextUrl));

	return NextResponse.next({ request: { headers: requestHeaders } });
});

export const config = {
	matcher: [
		// Skip Next.js internals and all static files, unless found in search params
		"/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
		// Always run for API routes
		"/(api|trpc)(.*)",
	],
};
