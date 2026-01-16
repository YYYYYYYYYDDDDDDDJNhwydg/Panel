'use client'

import { Badge } from '@heroui/badge'
import {
	Avatar,
	Button,
	Dropdown,
	DropdownItem,
	DropdownMenu,
	DropdownTrigger,
	Navbar,
	NavbarBrand,
	NavbarContent,
	NavbarItem,
	NavbarMenu,
	NavbarMenuItem,
	Tooltip
} from '@heroui/react'
import {
	Bell,
	ChevronLeft,
	ChevronRight,
	FileText,
	Home,
	LogOut,
	Settings,
	UserCog,
	Users
} from 'lucide-react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useState } from 'react'

import { SidebarItem } from '@/shared/type'

import { useAuthStore } from '@/stores/auth.store'

export default function Sidebar() {
	const { user, logout } = useAuthStore()
	const router = useRouter()
	const pathname = usePathname()
	const [collapsed, setCollapsed] = useState(false)

	const menuItems: SidebarItem[] = [
		{
			name: 'Главная',
			href: '/',
			icon: <Home className='h-5 w-5' />
		},
		{
			name: 'Администраторы',
			href: '/administrators',
			icon: <UserCog className='h-5 w-5' />,
			badge: 3
		},
		{
			name: 'Пользователи',
			href: '/users',
			icon: <Users className='h-5 w-5' />,
			badge: 12
		},
		{
			name: 'Публикации',
			href: '/posts',
			icon: <FileText className='h-5 w-5' />,
			badge: 45
		}
	]

	const handleLogout = () => {
		logout()
		router.push('/login')
	}

	return (
		<div
			className={`from-default-50 to-default-100 border-default-200 flex h-screen flex-col border-r bg-gradient-to-b transition-all duration-300 ${
				collapsed ? 'w-20' : 'w-64'
			}`}
		>
			<div className='border-default-200 border-b p-6'>
				<NavbarBrand className='gap-3'>
					<div className='from-primary to-secondary flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br'>
						<FileText className='h-6 w-6 text-white' />
					</div>
					{!collapsed && (
						<div>
							<p className='from-primary to-secondary bg-gradient-to-r bg-clip-text text-xl font-bold text-transparent'>
								Admin Panel
							</p>
							<p className='text-default-500 text-xs'>v1.0.0</p>
						</div>
					)}
				</NavbarBrand>
			</div>

			<nav className='flex-1 overflow-y-auto p-4'>
				<div className='space-y-2'>
					{menuItems.map(item => {
						const isActive = pathname === item.href

						return collapsed ? (
							<Tooltip
								key={item.name}
								content={item.name}
								placement='right'
								showArrow
							>
								<Link href={item.href}>
									<Button
										variant={isActive ? 'solid' : 'light'}
										color={isActive ? 'primary' : 'default'}
										className={`h-12 w-12 min-w-0 p-0 ${isActive ? 'shadow-md' : ''}`}
										isIconOnly
									>
										<div className='relative'>
											{item.icon}
											{item.badge && (
												<Badge
													color='danger'
													size='sm'
													className='absolute -top-2 -right-2'
												>
													{item.badge}
												</Badge>
											)}
										</div>
									</Button>
								</Link>
							</Tooltip>
						) : (
							<Link key={item.name} href={item.href}>
								<Button
									variant={isActive ? 'solid' : 'light'}
									color={isActive ? 'primary' : 'default'}
									className={`h-12 w-full justify-start px-4 ${
										isActive ? 'shadow-md' : ''
									}`}
									startContent={item.icon}
								>
									<div className='flex w-full items-center justify-between'>
										<span>{item.name}</span>
										{item.badge && (
											<Badge color='danger' size='sm'>
												{item.badge}
											</Badge>
										)}
									</div>
								</Button>
							</Link>
						)
					})}
				</div>
			</nav>

			<div className='border-default-200 border-t p-4'>
				{collapsed ? (
					<Tooltip content='Профиль' placement='right' showArrow>
						<Dropdown placement='top-start'>
							<DropdownTrigger>
								<Button
									variant='light'
									isIconOnly
									className='h-12 w-12'
								>
									<Avatar
										src={user?.avatar}
										name={user?.name}
										size='sm'
										className='ring-primary ring-2'
									/>
								</Button>
							</DropdownTrigger>
							<DropdownMenu aria-label='Профиль'>
								<DropdownItem
									key='profile'
									href='/profile'
									startContent={
										<Settings className='h-4 w-4' />
									}
								>
									Профиль
								</DropdownItem>
								<DropdownItem
									key='logout'
									color='danger'
									onClick={handleLogout}
									startContent={
										<LogOut className='h-4 w-4' />
									}
								>
									Выйти
								</DropdownItem>
							</DropdownMenu>
						</Dropdown>
					</Tooltip>
				) : (
					<Dropdown placement='top-start'>
						<DropdownTrigger>
							<Button
								variant='light'
								className='hover:bg-default-100 h-auto w-full p-3 transition-colors'
							>
								<div className='flex w-full items-center gap-3'>
									<Avatar
										src={user?.avatar}
										name={user?.name}
										size='md'
										className='ring-primary ring-2'
									/>
									<div className='flex-1 text-left'>
										<p className='text-sm font-semibold'>
											{user?.name}
										</p>
										<p className='text-default-500 text-xs capitalize'>
											{user?.role}
										</p>
									</div>
									<ChevronRight className='text-default-400 h-4 w-4' />
								</div>
							</Button>
						</DropdownTrigger>
						<DropdownMenu aria-label='Профиль'>
							<DropdownItem
								key='profile'
								href='/profile'
								startContent={<Settings className='h-4 w-4' />}
							>
								Настройки профиля
							</DropdownItem>
							<DropdownItem
								key='notifications'
								href='/notifications'
								startContent={<Bell className='h-4 w-4' />}
							>
								Уведомления
							</DropdownItem>
							<DropdownItem
								key='logout'
								color='danger'
								onClick={handleLogout}
								startContent={<LogOut className='h-4 w-4' />}
							>
								Выйти из системы
							</DropdownItem>
						</DropdownMenu>
					</Dropdown>
				)}

				<div className='mt-4 flex justify-center'>
					<Button
						variant='light'
						isIconOnly
						size='sm'
						onPress={() => setCollapsed(!collapsed)}
						className='rounded-full'
					>
						{collapsed ? (
							<ChevronRight className='h-4 w-4' />
						) : (
							<ChevronLeft className='h-4 w-4' />
						)}
					</Button>
				</div>
			</div>
		</div>
	)
}
