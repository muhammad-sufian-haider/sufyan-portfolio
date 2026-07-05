import { auth } from "./lib/auth";

export default auth((req) => {
  // Add custom middleware logic here if needed
});

export const config = {
  matcher: ["/dashboard/:path*", "/api/protected/:path*"],
};
