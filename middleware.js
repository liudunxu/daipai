import { NextResponse } from 'next/server'

const DEFAULT_LOCALE = 'en'
const CHINA_LOCALE = 'zh'

function isFromChina(request) {
  // Check Cloudflare country header
  const cfCountry = request.headers.get('cf-ipcountry')
  if (cfCountry === 'CN') return true

  // Check Vercel edge country header
  const vercelCountry = request.headers.get('x-vercel-ip-country')
  if (vercelCountry === 'CN') return true

  // Check Accept-Language header for Chinese
  const acceptLang = request.headers.get('accept-language') || ''
  if (acceptLang.toLowerCase().includes('zh')) return true

  // 不再用 IP 首段前缀猜测中国：'54.' 是 AWS、'45.'/'103.'/'185.' 等是全球段，
  // 会把大量非中国流量误判成中文。cf-ipcountry / x-vercel-ip-country 才是权威来源。
  return false
}

export function middleware(request) {
  // Skip API routes and static files
  const pathname = request.nextUrl.pathname
  if (
    pathname.startsWith('/api/') ||
    pathname.startsWith('/_next/') ||
    pathname.startsWith('/static/') ||
    pathname.includes('.')
  ) {
    return NextResponse.next()
  }

  // Check existing locale cookie
  const localeCookie = request.cookies.get('locale')
  
  if (!localeCookie) {
    // Detect locale
    const locale = isFromChina(request) ? CHINA_LOCALE : DEFAULT_LOCALE
    
    const response = NextResponse.next()
    response.cookies.set('locale', locale, {
      maxAge: 60 * 60 * 24 * 365, // 1 year
      path: '/',
    })
    
    return response
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next|static|.*\\.).*)'],
}