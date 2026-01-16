import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { cookies } from 'next/headers'

import { SITE_DESCRIPTION, SITE_NAME } from '@/constants/seo.constant'

import './globals.scss'
import { Providers } from './providers'

const inter = Inter({
	subsets: ['latin', 'cyrillic'],
	variable: '--font-inter'
})

export const metadata: Metadata = {
	title: {
		absolute: SITE_NAME,
		template: `%s | ${SITE_NAME}`
	},
	description: SITE_DESCRIPTION
}

export default async function RootLayout({
	children
}: Readonly<{
	children: React.ReactNode
}>) {
	const cookieStore = await cookies()
	const token = cookieStore.get('token')?.value

	return (
		<html lang='ru' className={inter.variable}>
			<body className={`${inter.className} antialiased`}>
				{' '}
				<Providers token={token}>{children}</Providers>
			</body>
		</html>
	)
}
