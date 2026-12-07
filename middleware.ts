import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const hostname = request.headers.get('host');
  const { pathname } = request.nextUrl;

  // Only apply this auth logic to the manage subdomain
  if (hostname === 'manage.playbeat.digital') {
    
    // Check for your session cookie (e.g., from NextAuth or a custom JWT)
    const sessionToken = request.cookies.get('next-auth.session-token') || request.cookies.get('auth_token');

    // If no session and not already on the login page, redirect to login
    if (!sessionToken && !pathname.startsWith('/login')) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('callbackUrl', pathname); // Remember where they wanted to go
      return NextResponse.redirect(loginUrl);
    }
  }

  // Allow the request to proceed
  return NextResponse.next();
}

// Configure which routes the middleware should run on
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!_next/static|_next/image|favicon.ico|public|api/auth).*)',
  ],
};
