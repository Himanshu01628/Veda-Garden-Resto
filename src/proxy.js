import { NextResponse } from 'next/server';
import { decrypt } from '@/lib/auth';

const protectedRoutes = ['/dashboard', '/checkout', '/settings', '/account', '/saved-addresses', '/my-favorites', '/rewards', '/track-order', '/admin'];

export async function proxy(req) {
  const path = req.nextUrl.pathname;
  
  // Check if current path requires authentication
  const isProtected = protectedRoutes.some(route => path.startsWith(route));

  if (isProtected) {
    const session = req.cookies.get('session')?.value;
    
    // Verify session
    const parsed = await decrypt(session);

    if (!parsed) {
      const url = req.nextUrl.clone();
      url.pathname = '/login';
      url.searchParams.set('redirect', path);
      return NextResponse.redirect(url);
    }
  }

  // Check if accessing auth pages while already logged in
  const authRoutes = ['/login', '/signup', '/verify-otp'];
  if (authRoutes.includes(path)) {
    const session = req.cookies.get('session')?.value;
    const parsed = await decrypt(session);
    if (parsed) {
      return NextResponse.redirect(new URL('/dashboard', req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
