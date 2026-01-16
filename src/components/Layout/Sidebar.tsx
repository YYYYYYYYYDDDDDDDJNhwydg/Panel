'use client'

import {
	Avatar,
	Dropdown,
	DropdownItem,
	DropdownMenu,
	DropdownTrigger,
	Navbar,
	NavbarContent,
	NavbarMenu,
	NavbarMenuItem
} from '@heroui/react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

import { useAuthStore } from '@/stores/auth.store'

const menuItems = [
	{ name: 'Главная', href: '/' },
	{ name: 'Администраторы', href: '/administrators' },
	{ name: 'Пользователи', href: '/users' },
	{ name: 'Публикации', href: '/posts' }
]

export default function Sidebar() {
	const { user, logout } = useAuthStore()
	const router = useRouter()

	const handleLogout = () => {
		logout()
		router.push('/login')
	}

	return (
		<Navbar className='fixed top-0 left-0 h-screen w-64'>
			<div className='flex h-full flex-col'>
				<NavbarContent className='flex-col items-start'>
					<h2 className='mb-8 text-xl font-bold'>Admin Panel</h2>
				</NavbarContent>

				<NavbarMenu className='flex-grow'>
					{menuItems.map(item => (
						<NavbarMenuItem key={item.name}>
							<Link
								href={item.href}
								className='hover:bg-default-100 w-full rounded-lg p-3 transition-colors'
							>
								{item.name}
							</Link>
						</NavbarMenuItem>
					))}
				</NavbarMenu>

				<div className='mt-auto border-t p-4'>
					<Dropdown placement='top-end'>
						<DropdownTrigger>
							<div className='hover:bg-default-100 flex cursor-pointer items-center gap-3 rounded-lg p-2'>
								<Avatar
									src={user?.avatar}
									name={user?.name}
									size='sm'
								/>
								<div className='flex flex-col'>
									<span className='font-medium'>
										{user?.name}
									</span>
									<span className='text-default-500 text-sm'>
										{user?.role}
									</span>
								</div>
							</div>
						</DropdownTrigger>
						<DropdownMenu>
							<DropdownItem key='profile' href='/profile'>
								Профиль
							</DropdownItem>
							<DropdownItem
								key='logout'
								color='danger'
								onClick={handleLogout}
							>
								Выйти
							</DropdownItem>
						</DropdownMenu>
					</Dropdown>
				</div>
			</div>
		</Navbar>
	)
}
