import createMiddleware from 'next-intl/middleware';
import { NextRequest, NextResponse } from 'next/server';
import { routing } from './i18n/routing';

const localize = createMiddleware(routing);
const rootMetadata = new Set(['/robots.txt', '/sitemap.xml']);

export default function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname.replace(/%2e/gi, '.');

  // Root file paths must not be treated as locale segments.
  if (/^\/[^/]*\.[^/]*$/.test(pathname)) {
    if (rootMetadata.has(pathname)) return NextResponse.next();

    return new NextResponse(request.method === 'HEAD' ? null : 'Not Found', {
      status: 404,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'X-Robots-Tag': 'noindex',
      },
    });
  }

  return localize(request);
}

export const config = {
  matcher: [
    '/((?!api|_next|_vercel|.*\\..*).*)',
    '/([^/]*\\.[^/]*)',
  ],
};
