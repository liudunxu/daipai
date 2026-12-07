import { NextResponse } from 'next/server'

// English-first site (targets Google/overseas traffic). Locale is always 'en'.
export function middleware(request) {
  const pathname = request.nextUrl.pathname
  if (
    pathname.startsWith('/api/') ||
    pathname.startsWith('/_next/') ||
    pathname.startsWith('/static/') ||
    pathname.includes('.')
  ) {
    return NextResponse.next()
  }

  const localeCookie = request.cookies.get('locale')
  if (!localeCookie || localeCookie.value !== 'en') {
    const response = NextResponse.next()
    response.cookies.set('locale', 'en', {
      maxAge: 60 * 60 * 24 * 365,
      path: '/',
    })
    return response
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next|static|.*\\.).*)'],
}
