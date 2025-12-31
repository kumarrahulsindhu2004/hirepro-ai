import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isPublicRoute = createRouteMatcher([
  "/",
  "/signin(.*)",
  "/signup(.*)",
]);

export default clerkMiddleware((auth, req) => {
     console.log("MIDDLEWARE HIT:", req.nextUrl.pathname);
  if (isPublicRoute(req)) {
    return;   // allow public pages
  }

  // just call auth — it will enforce sign-in automatically
  auth();
});

export const config = {
  matcher: [
    "/((?!_next|.*\\..*).*)",
    "/(api|trpc)(.*)",
  ],
};
