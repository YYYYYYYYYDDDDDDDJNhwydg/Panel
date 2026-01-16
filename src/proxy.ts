import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const publicPaths = ['/login', '/forgot-password']

export function proxy(request: NextRequest) {
	const { pathname } = request.nextUrl

	const isPublicPath = publicPaths.some(path => pathname.startsWith(path))

	const token = request.cookies.get('token')?.value

	if (!token && !isPublicPath) {
		const loginUrl = new URL('/login', request.url)
		loginUrl.searchParams.set('redirect', pathname)
		return NextResponse.redirect(loginUrl)
	}

	if (token && pathname.startsWith('/login')) {
		return NextResponse.redirect(new URL('/', request.url))
	}

	return NextResponse.next()
}

// export function proxy(request: NextRequest) {
// 	return NextResponse.next()
// }

export const config = {
	matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)']
}
