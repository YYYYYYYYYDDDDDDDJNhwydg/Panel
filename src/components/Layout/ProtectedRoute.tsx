'use client'

import { Spinner } from '@heroui/react'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

import { authService } from '@/shared/services/auth.service'

import { useAuthStore } from '@/stores/auth.store'

export default function ProtectedRoute({
	children
}: {
	children: React.ReactNode
}) {
	const [isChecking, setIsChecking] = useState(true)
	const { isAuthenticated, checkAuth, initialize } = useAuthStore()
	const router = useRouter()
	const pathname = usePathname()

	useEffect(() => {
		const verifyAuth = async () => {
			setIsChecking(true)

			const token = authService.getToken()

			if (!token) {
				router.push(`/login?redirect=${encodeURIComponent(pathname)}`)
				return
			}

			const isValid = await checkAuth()

			if (!isValid) {
				router.push(
					`/login?redirect=${encodeURIComponent(pathname)}&error=session_expired`
				)
				return
			}

			setIsChecking(false)
		}

		verifyAuth()
	}, [pathname, router, checkAuth])

	useEffect(() => {
		initialize()
	}, [initialize])

	if (isChecking) {
		return (
			<div className='flex min-h-screen items-center justify-center'>
				<div className='text-center'>
					<Spinner size='lg' />
					<p className='text-default-500 mt-4'>
						Проверка авторизации...
					</p>
				</div>
			</div>
		)
	}

	if (!isAuthenticated) {
		return null
	}

	return <>{children}</>
}
