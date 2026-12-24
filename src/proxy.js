import { convexAuthNextjsProxy, nextjsProxyRedirect } from "@/lib/convexAuth";

export default convexAuthNextjsProxy(async (request, { isAuthenticated }) => {
  const isAuthPage = request.nextUrl.pathname === "/auth";
  const authed = await isAuthenticated();

  if (!isAuthPage && !authed) return nextjsProxyRedirect(request, "/auth");
  if (isAuthPage && authed) return nextjsProxyRedirect(request, "/");
});

export const config = {
  // /auth/* routes stay excluded; the /auth page is now included
  matcher: ["/((?!auth/|_next/static|_next/image|favicon.ico).*)"],
};