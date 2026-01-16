'use client'

import {
	Avatar,
	BreadcrumbItem,
	Breadcrumbs,
	Button,
	Chip,
	Dropdown,
	DropdownItem,
	DropdownMenu,
	DropdownTrigger,
	Navbar,
	NavbarContent,
	NavbarItem
} from '@heroui/react'
import {
	Bell,
	Globe,
	HelpCircle,
	Moon,
	Settings,
	Sun,
	User
} from 'lucide-react'
import { useTheme } from 'next-themes'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

import { useAuthStore } from '@/stores/auth.store'

export default function Header() {
	const pathname = usePathname()
	const { theme, setTheme } = useTheme()
	const { user } = useAuthStore()
	const [notifications] = useState(3)

	const getBreadcrumbs = () => {
		const paths = pathname.split('/').filter(Boolean)
		return paths.map((path, index) => ({
			label: path.charAt(0).toUpperCase() + path.slice(1),
			href: '/' + paths.slice(0, index + 1).join('/')
		}))
	}

	const breadcrumbs = getBreadcrumbs()

	return (
		<Navbar
			className='border-default-200 border-b bg-white/80 backdrop-blur-sm'
			maxWidth='full'
		>
			<NavbarContent className='gap-4'>
				<Breadcrumbs>
					<BreadcrumbItem href='/'>Главная</BreadcrumbItem>
					{breadcrumbs.map(item => (
						<BreadcrumbItem key={item.href} href={item.href}>
							{item.label}
						</BreadcrumbItem>
					))}
				</Breadcrumbs>
			</NavbarContent>

			<NavbarContent justify='end'>
				<NavbarItem>
					<Dropdown placement='bottom-end'>
						<DropdownTrigger>
							<Button
								variant='light'
								isIconOnly
								className='relative'
								radius='full'
							>
								<Bell className='h-5 w-5' />
								{notifications > 0 && (
									<Chip
										size='sm'
										color='danger'
										className='absolute -top-1 -right-1 h-5 min-w-5 text-xs'
									>
										{notifications}
									</Chip>
								)}
							</Button>
						</DropdownTrigger>
						<DropdownMenu aria-label='Уведомления'>
							<DropdownItem key='all' className='text-center'>
								Показать все уведомления
							</DropdownItem>
						</DropdownMenu>
					</Dropdown>
				</NavbarItem>

				<NavbarItem>
					<Button
						variant='light'
						isIconOnly
						onPress={() =>
							setTheme(theme === 'dark' ? 'light' : 'dark')
						}
						radius='full'
					>
						{theme === 'dark' ? (
							<Sun className='h-5 w-5' />
						) : (
							<Moon className='h-5 w-5' />
						)}
					</Button>
				</NavbarItem>

				<NavbarItem>
					<Dropdown placement='bottom-end'>
						<DropdownTrigger>
							<Button variant='light' isIconOnly radius='full'>
								<Globe className='h-5 w-5' />
							</Button>
						</DropdownTrigger>
						<DropdownMenu aria-label='Язык'>
							<DropdownItem key='ru'>Русский</DropdownItem>
							<DropdownItem key='en'>English</DropdownItem>
						</DropdownMenu>
					</Dropdown>
				</NavbarItem>

				<NavbarItem>
					<Button variant='light' isIconOnly radius='full'>
						<HelpCircle className='h-5 w-5' />
					</Button>
				</NavbarItem>

				<NavbarItem>
					<Dropdown placement='bottom-end'>
						<DropdownTrigger>
							<Button
								variant='light'
								className='gap-2'
								startContent={
									<Avatar
										size='sm'
										src={user?.avatar}
										name={user?.name}
										className='ring-primary/20 ring-2'
									/>
								}
							>
								<div className='hidden flex-col items-start md:flex'>
									<span className='text-sm font-semibold'>
										{user?.name}
									</span>
									<span className='text-default-500 text-xs capitalize'>
										{user?.role}
									</span>
								</div>
							</Button>
						</DropdownTrigger>
						<DropdownMenu aria-label='Профиль'>
							<DropdownItem
								key='profile'
								href='/profile'
								startContent={<User className='h-4 w-4' />}
							>
								Мой профиль
							</DropdownItem>
							<DropdownItem
								key='settings'
								href='/settings'
								startContent={<Settings className='h-4 w-4' />}
							>
								Настройки
							</DropdownItem>
						</DropdownMenu>
					</Dropdown>
				</NavbarItem>
			</NavbarContent>
		</Navbar>
	)
}
