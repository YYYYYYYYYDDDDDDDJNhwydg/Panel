'use client'

import {
	Avatar,
	Button,
	Card,
	Chip,
	Dropdown,
	DropdownItem,
	DropdownMenu,
	DropdownTrigger,
	Input,
	Modal,
	ModalBody,
	ModalContent,
	ModalHeader,
	Pagination,
	Spinner,
	Table,
	TableBody,
	TableCell,
	TableColumn,
	TableHeader,
	TableRow,
	Tooltip,
	useDisclosure
} from '@heroui/react'
import { formatDistanceToNow } from 'date-fns'
import { ru } from 'date-fns/locale'
import {
	Calendar,
	Download,
	Eye,
	FileText,
	Filter,
	MessageSquare,
	MoreVertical,
	Search,
	Share2,
	User,
	Users
} from 'lucide-react'
import { useEffect, useState } from 'react'

import { Comment, Post } from '@/shared/type'

import { useAuthStore } from '@/stores/auth.store'
import { usePostStore } from '@/stores/post.store'

export default function HomePage() {
	const {
		posts,
		loading,
		page,
		pageSize,
		total,
		search,
		selectedPost,
		fetchPosts,
		setPage,
		setPageSize,
		setSearch,
		fetchComments,
		setSelectedPost
	} = usePostStore()

	const { user } = useAuthStore()
	const [comments, setComments] = useState<Comment[]>([])
	const [commentsLoading, setCommentsLoading] = useState(false)
	const { isOpen, onOpen, onClose } = useDisclosure()

	const { isAuthenticated } = useAuthStore()

	useEffect(() => {
		if (isAuthenticated) {
			fetchPosts()
		}
	}, [isAuthenticated, page, pageSize, search, fetchPosts])

	const handleViewComments = async (post: Post) => {
		try {
			setCommentsLoading(true)
			setSelectedPost(post)
			// const postComments = await fetchComments(post.id)
			// setComments(postComments)
			onOpen()
		} catch (error) {
			console.error('Error loading comments:', error)
		} finally {
			setCommentsLoading(false)
		}
	}

	const columns = [
		{ key: 'id', label: 'ID', sortable: true },
		{ key: 'title', label: 'Заголовок', sortable: true },
		{ key: 'body', label: 'Содержание' },
		{ key: 'userId', label: 'Автор', sortable: true },
		{ key: 'createdAt', label: 'Дата', sortable: true },
		{ key: 'actions', label: 'Действия' }
	]

	const getInitials = (name: string) => {
		return name
			.split(' ')
			.map(word => word[0])
			.join('')
			.toUpperCase()
	}

	const renderCell = (post: Post, columnKey: React.Key) => {
		switch (columnKey) {
			case 'id':
				return (
					<span className='text-default-500 font-mono'>
						#{post.id}
					</span>
				)

			case 'title':
				return (
					<div className='flex items-center gap-3'>
						<div className='from-primary/10 to-secondary/10 flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br'>
							<FileText className='text-primary h-5 w-5' />
						</div>
						<div>
							<p className='font-semibold'>{post.title}</p>
							<p className='text-default-500 text-xs'>
								{post.body.substring(0, 30)}...
							</p>
						</div>
					</div>
				)

			case 'body':
				return (
					<Tooltip content={post.body}>
						<p className='max-w-xs truncate'>{post.body}</p>
					</Tooltip>
				)

			case 'userId':
				return (
					<div className='flex items-center gap-2'>
						<Avatar
							size='sm'
							name={`User ${post.userId}`}
							className='from-primary to-secondary bg-gradient-to-br text-white'
						/>
						<span>Пользователь #{post.userId}</span>
					</div>
				)

			case 'createdAt':
				return (
					<div className='flex items-center gap-2'>
						<Calendar className='text-default-400 h-4 w-4' />
						<span className='text-sm'>
							{formatDistanceToNow(new Date(post.createdAt), {
								addSuffix: true,
								locale: ru
							})}
						</span>
					</div>
				)

			case 'actions':
				return (
					<div className='flex items-center gap-2'>
						<Dropdown>
							<DropdownTrigger>
								<Button isIconOnly size='sm' variant='light'>
									<MoreVertical className='h-4 w-4' />
								</Button>
							</DropdownTrigger>
							<DropdownMenu aria-label='Действия с постом'>
								<DropdownItem
									key='view'
									startContent={<Eye className='h-4 w-4' />}
								>
									Просмотреть
								</DropdownItem>
								<DropdownItem
									key='comments'
									startContent={
										<MessageSquare className='h-4 w-4' />
									}
									onPress={() => handleViewComments(post)}
								>
									Комментарии
								</DropdownItem>
								<DropdownItem
									key='share'
									startContent={
										<Share2 className='h-4 w-4' />
									}
								>
									Поделиться
								</DropdownItem>
								<DropdownItem
									key='download'
									startContent={
										<Download className='h-4 w-4' />
									}
								>
									Экспорт
								</DropdownItem>
							</DropdownMenu>
						</Dropdown>
					</div>
				)

			default:
				return String(post[columnKey as keyof Post])
		}
	}

	return (
		<div className='space-y-6'>
			<div className='flex flex-col justify-between gap-4 lg:flex-row lg:items-center'>
				<div>
					<h1 className='text-3xl font-bold'>Главная панель</h1>
					<p className='text-default-500 mt-2'>
						Добро пожаловать, {user?.name || '...'}! Вот обзор ваших
						публикаций.
					</p>
				</div>

				<div className='flex items-center gap-4'>
					<Chip color='primary' variant='flat'>
						Всего постов: {total}
					</Chip>
					<Button
						color='primary'
						startContent={<Download className='h-4 w-4' />}
					>
						Экспорт данных
					</Button>
				</div>
			</div>

			{/* Статистика */}
			<div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4'>
				<Card className='bg-gradient-to-br from-blue-50 to-blue-100 p-6'>
					<div className='flex items-center justify-between'>
						<div>
							<p className='text-sm text-blue-600'>
								Всего постов
							</p>
							<h3 className='mt-2 text-2xl font-bold'>{total}</h3>
						</div>
						<div className='flex h-12 w-12 items-center justify-center rounded-lg bg-blue-500'>
							<FileText className='h-6 w-6 text-white' />
						</div>
					</div>
				</Card>

				<Card className='bg-gradient-to-br from-green-50 to-green-100 p-6'>
					<div className='flex items-center justify-between'>
						<div>
							<p className='text-sm text-green-600'>Сегодня</p>
							<h3 className='mt-2 text-2xl font-bold'>12</h3>
						</div>
						<div className='flex h-12 w-12 items-center justify-center rounded-lg bg-green-500'>
							<Calendar className='h-6 w-6 text-white' />
						</div>
					</div>
				</Card>

				<Card className='bg-gradient-to-br from-purple-50 to-purple-100 p-6'>
					<div className='flex items-center justify-between'>
						<div>
							<p className='text-sm text-purple-600'>
								Комментарии
							</p>
							<h3 className='mt-2 text-2xl font-bold'>348</h3>
						</div>
						<div className='flex h-12 w-12 items-center justify-center rounded-lg bg-purple-500'>
							<MessageSquare className='h-6 w-6 text-white' />
						</div>
					</div>
				</Card>

				<Card className='bg-gradient-to-br from-orange-50 to-orange-100 p-6'>
					<div className='flex items-center justify-between'>
						<div>
							<p className='text-sm text-orange-600'>
								Активные пользователи
							</p>
							<h3 className='mt-2 text-2xl font-bold'>156</h3>
						</div>
						<div className='flex h-12 w-12 items-center justify-center rounded-lg bg-orange-500'>
							<Users className='h-6 w-6 text-white' />
						</div>
					</div>
				</Card>
			</div>

			{/* Панель управления */}
			<Card className='p-6'>
				<div className='mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center'>
					<div className='max-w-md flex-1'>
						<Input
							placeholder='Поиск по заголовку или содержанию...'
							startContent={
								<Search className='text-default-400 h-4 w-4' />
							}
							value={search}
							onValueChange={setSearch}
							className='w-full'
							variant='bordered'
						/>
					</div>

					<div className='flex items-center gap-2'>
						<Button
							variant='bordered'
							startContent={<Filter className='h-4 w-4' />}
						>
							Фильтры
						</Button>
						<Button
							color='primary'
							onPress={() => fetchPosts()}
							isLoading={loading}
						>
							Обновить
						</Button>
					</div>
				</div>

				{/* Таблица */}
				<Table
					aria-label='Таблица постов'
					bottomContent={
						<div className='flex items-center justify-between px-2 py-4'>
							<div className='flex items-center gap-2'>
								<span className='text-default-500 text-sm'>
									Строк на странице:
								</span>
								<select
									className='bg-default-100 rounded-lg border-none px-3 py-1 text-sm'
									value={pageSize}
									onChange={e =>
										setPageSize(Number(e.target.value))
									}
								>
									{[5, 10, 25, 50].map(size => (
										<option key={size} value={size}>
											{size}
										</option>
									))}
								</select>
							</div>

							<Pagination
								total={Math.ceil(total / pageSize)}
								page={page}
								onChange={setPage}
								color='primary'
								variant='flat'
							/>
						</div>
					}
				>
					<TableHeader columns={columns}>
						{column => (
							<TableColumn
								key={column.key}
								allowsSorting={column.sortable}
							>
								{column.label}
							</TableColumn>
						)}
					</TableHeader>

					<TableBody
						items={posts}
						isLoading={loading}
						loadingContent={<Spinner label='Загрузка...' />}
						emptyContent='Посты не найдены'
					>
						{post => (
							<TableRow key={post.id}>
								{columnKey => (
									<TableCell>
										{renderCell(post, columnKey)}
									</TableCell>
								)}
							</TableRow>
						)}
					</TableBody>
				</Table>
			</Card>

			<Modal
				isOpen={isOpen}
				onClose={onClose}
				size='3xl'
				scrollBehavior='inside'
			>
				<ModalContent>
					<ModalHeader>
						<div className='flex items-center gap-3'>
							<MessageSquare className='text-primary h-6 w-6' />
							<div>
								<h2 className='text-xl font-bold'>
									Комментарии к посту
								</h2>
								<p className='text-default-500 text-sm'>
									{selectedPost?.title}
								</p>
							</div>
						</div>
					</ModalHeader>

					<ModalBody>
						{commentsLoading ? (
							<div className='flex items-center justify-center py-12'>
								<Spinner size='lg' />
							</div>
						) : comments.length === 0 ? (
							<div className='py-12 text-center'>
								<MessageSquare className='text-default-300 mx-auto mb-4 h-12 w-12' />
								<p className='text-default-500'>
									Нет комментариев
								</p>
							</div>
						) : (
							<div className='space-y-4'>
								{comments.map(comment => (
									<Card key={comment.id} className='p-4'>
										<div className='flex gap-3'>
											<Avatar
												size='sm'
												name={getInitials(comment.name)}
												className='from-primary to-secondary bg-gradient-to-br text-white'
											/>
											<div className='flex-1'>
												<div className='flex items-center justify-between'>
													<div>
														<p className='font-semibold'>
															{comment.name}
														</p>
														<p className='text-default-500 text-xs'>
															{comment.email}
														</p>
													</div>
													<Chip
														size='sm'
														variant='flat'
														color='primary'
													>
														#{comment.id}
													</Chip>
												</div>
												<p className='text-default-700 mt-2'>
													{comment.body}
												</p>
											</div>
										</div>
									</Card>
								))}
							</div>
						)}
					</ModalBody>
				</ModalContent>
			</Modal>
		</div>
	)
}
