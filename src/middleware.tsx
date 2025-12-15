import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getToken } from 'next-auth/jwt'

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // فقط برای مسیرهای admin بررسی انجام بده
  if (pathname.startsWith('/adminDashboard')) {
    const token = await getToken({
      req: request,
      secret: process.env.NEXTAUTH_SECRET,
    })

    if (!token) {
      return NextResponse.redirect(new URL('/signin', request.url))
    }
  }

  return NextResponse.next()
}

// فقط مسیرهای خاص بررسی بشن
export const config = {
  matcher: ['/adminDashboard/:path*'],
}
