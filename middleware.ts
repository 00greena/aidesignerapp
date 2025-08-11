import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

export default withAuth(
  function middleware(req) {
    const { pathname } = req.nextUrl;
    
    // Protect dashboard routes
    if (pathname.startsWith('/design') || pathname.startsWith('/projects')) {
      if (!req.nextauth.token) {
        return NextResponse.redirect(new URL('/auth/signin', req.url));
      }
    }
    
    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const { pathname } = req.nextUrl;
        
        // Protect API routes
        if (pathname.startsWith('/api/') && !pathname.startsWith('/api/auth/')) {
          return !!token;
        }
        
        return true;
      },
    },
  }
);

export const config = {
  matcher: [
    '/design/:path*',
    '/projects/:path*',
    '/api/ai/:path*',
    '/api/projects/:path*'
  ],
};
