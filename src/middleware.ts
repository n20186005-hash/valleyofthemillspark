import createMiddleware from 'next-intl/middleware';
import { NextRequest, NextResponse } from 'next/server';
import { routing } from './i18n/routing';

const localize = createMiddleware(routing);
const canonicalHost = 'valleyofthemillspark.com';
const canonicalOrigin = 'https://' + canonicalHost;
const rootMetadata = new Set(['/robots.txt', '/sitemap.xml']);

export default function middleware(request: NextRequest) {
  const { hostname, pathname, protocol, search } = request.nextUrl;
  const host = request.headers.get('host')?.split(':')[0].toLowerCase() || hostname;
  const forwardedProtocol = request.headers.get('x-forwarded-proto')?.split(',')[0].trim();
  const isHttp = forwardedProtocol ? forwardedProtocol === 'http' : protocol === 'http:';

  if (host === 'www.' + canonicalHost || (host === canonicalHost && isHttp)) {
    const destination = new URL(canonicalOrigin);
    destination.pathname = pathname;
    destination.search = search;
    return NextResponse.redirect(destination, 308);
  }

  // Classify escaped dots without decoding path separators or rewriting URLs.
  const filePath = pathname.replace(/%(?:25)*2e/gi, '.');
  if (/^\/[^/]*\.[^/]*$/.test(filePath)) {
    if (rootMetadata.has(filePath)) return NextResponse.next();

    return new NextResponse(request.method === 'HEAD' ? null : 'Not Found', {
      status: 404,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'X-Robots-Tag': 'noindex',
      },
    });
  }

  if (/^\/(?:api|_next|_vercel)/.test(pathname) || pathname.includes('.')) {
    return NextResponse.next();
  }

  return localize(request);
}

export const config = {
  matcher: '/:path*',
};
