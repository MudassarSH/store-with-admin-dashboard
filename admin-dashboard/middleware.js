import { authMiddleware } from "@clerk/nextjs";
import {clerkMiddleware} from '@clerk/nextjs/server'

export default clerkMiddleware({
  publicRoutes: ['/api/public/:path*'], // Adjust the path according to your needs
});

export const config = {
  matcher: ["/((?!.+\\.[\\w]+$|_next).*)","/","/(api|trpc)(.*)"],
};