import { auth } from "@/auth";
import {
  PROTECTED_ROUTES,
  REDIRECT_ROUTES,
  REQUIRED_ORDER_ID_ROUTES,
} from "@/routes";
import { createId } from "@paralleldrive/cuid2";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export default auth(async (req) => {
  const isLoggedIn = !!req.auth;
  const { nextUrl } = req;
  const cookiesStore = await cookies();
  const orderId = cookiesStore.get("order-id");
  const searchCookieId = cookiesStore.get("search-cookie-id")?.value;

  if (!nextUrl.pathname.startsWith("/diagnostico")) {
    // Redireciona para "/diagnostico" ou retorna 404
    return NextResponse.redirect(new URL("/diagnostico", req.url));
    // ou
    // return new NextResponse('Not Found', { status: 404 })
  }

  if (!searchCookieId) {
    const cookieId = createId();
    cookiesStore.set({ name: "search-cookie-id", value: cookieId });
  }

  // const redirects = await getRedirect();

  const redirect = REDIRECT_ROUTES.find((r) => nextUrl.pathname === r.FromUrl);

  const isCheckoutRoute = REQUIRED_ORDER_ID_ROUTES.includes(nextUrl.pathname);
  const isPrivateRoute = PROTECTED_ROUTES.includes(nextUrl.pathname);

  if (redirect) return NextResponse.redirect(new URL(redirect.ToUrl, nextUrl));

  if (isCheckoutRoute && !orderId?.value)
    return NextResponse.redirect(new URL("/", nextUrl));

  if (isPrivateRoute && !isLoggedIn)
    return NextResponse.redirect(new URL("/", nextUrl));
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
