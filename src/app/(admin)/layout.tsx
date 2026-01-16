'use client'

import { Toaster } from 'sonner'

import Header from '@/components/Layout/Header'
import ProtectedRoute from '@/components/Layout/ProtectedRoute'
import Sidebar from '@/components/Layout/Sidebar'

export default function AdminLayout({
	children
}: {
	children: React.ReactNode
}) {
	return (
		<ProtectedRoute>
			<div className='from-default-50 to-default-100 flex min-h-screen bg-gradient-to-br'>
				<Sidebar />
				<div className='ml-0 flex flex-1 flex-col transition-all duration-300 lg:ml-20 xl:ml-64'>
					<Header />
					<main className='flex-1 overflow-auto p-4 lg:p-6'>
						{children}
					</main>
				</div>
			</div>
			<Toaster richColors position='top-right' />
		</ProtectedRoute>
	)
}
