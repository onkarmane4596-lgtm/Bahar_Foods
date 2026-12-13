import createMiddleware from 'next-intl/middleware';
import { NextResponse, type NextRequest } from 'next/server';
import { routing } from './i18n/routing';
import { updateSupabaseSession } from './lib/supabase/middleware';

const handleI18nRouting = createMiddleware(routing);

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Admin & API routes live outside [locale] prefix; refresh Supabase session and enforce auth gate
  if (pathname.startsWith('/admin')) {
    const response = NextResponse.next({ request });
    const { response: sessionResponse, user } = await updateSupabaseSession(request, response);

    if (!user && pathname !== '/admin/login') {
      const loginUrl = new URL('/admin/login', request.url);
      loginUrl.searchParams.set('next', pathname);
      return NextResponse.redirect(loginUrl);
    }

    return sessionResponse;
  }

  const i18nResponse = handleI18nRouting(request);
  const { response } = await updateSupabaseSession(request, i18nResponse);
  return response;
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)'],
};
