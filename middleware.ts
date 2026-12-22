import { type NextRequest, NextResponse } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";
export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const needsSession = ["/admin","/portal","/messages","/login","/signup","/auth"].some(p=>path.startsWith(p));
  if (!needsSession) return NextResponse.next();
  return updateSession(request);
}
export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"] };
