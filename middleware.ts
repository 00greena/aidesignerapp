import { auth } from '@/lib/auth';
import { NextResponse } from 'next/server';

export default auth((req) => {
  const { pathname } = req.nextUrl;
  
  // Protect dashboard routes
  if (pathname.startsWith('/design') || pathname.startsWith('/projects')) {
    if (!req.auth) {
      return NextResponse.redirect(new URL('/auth/signin', req.url));
    }
  }
  
  // Protect API routes
  if (pathname.startsWith('/api/') && !pathname.startsWith('/api/auth/')) {
    if (!req.auth) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
  }
  
  return NextResponse.next();
});

export const config = {
  matcher: [
    '/design/:path*',
    '/projects/:path*',
    '/api/ai/:path*',
    '/api/projects/:path*'
  ],
};
