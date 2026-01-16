'use client'

import { HeroUIProvider } from '@heroui/react'
import { useEffect } from 'react'

import { useAuthStore } from '@/stores/auth.store'

export function Providers({
	children,
	token
}: {
	children: React.ReactNode
	token?: string
}) {
	const { initialize } = useAuthStore()

	useEffect(() => {
		initialize()
	}, [initialize])

	return <HeroUIProvider>{children}</HeroUIProvider>
}
