// 'use client'

// import {
// 	Button,
// 	Dropdown,
// 	DropdownItem,
// 	DropdownMenu,
// 	DropdownTrigger,
// 	Input,
// 	Pagination,
// 	Select,
// 	SelectItem,
// 	Table,
// 	TableBody,
// 	TableCell,
// 	TableColumn,
// 	TableHeader,
// 	TableRow
// } from '@heroui/react'
// import { ChevronDown, Search } from 'lucide-react'
// import { useState } from 'react'

// interface Column<T> {
// 	key: keyof T
// 	label: string
// 	sortable?: boolean
// }

// interface DataTableProps<T> {
// 	data: T[]
// 	columns: Column<T>[]
// 	total: number
// 	loading: boolean
// 	onEdit: (item: T) => void
// 	onDelete: (id: number) => void
// 	onCreate: () => void
// 	onPageChange: (page: number) => void
// 	onPageSizeChange: (size: number) => void
// 	onSearch: (value: string) => void
// 	onSort: (key: keyof T) => void
// }

// export default function DataTable<T extends { id: number }>({
// 	data,
// 	columns,
// 	total,
// 	loading,
// 	onEdit,
// 	onDelete,
// 	onCreate,
// 	onPageChange,
// 	onPageSizeChange,
// 	onSearch,
// 	onSort
// }: DataTableProps<T>) {
// 	const [page, setPage] = useState(1)
// 	const [pageSize, setPageSize] = useState(10)

// 	const handlePageChange = (newPage: number) => {
// 		setPage(newPage)
// 		onPageChange(newPage)
// 	}

// 	const handlePageSizeChange = (size: number) => {
// 		setPageSize(size)
// 		onPageSizeChange(size)
// 	}

// 	return (
// 		<div className='space-y-4'>
// 			<div className='flex items-center justify-between'>
// 				<Input
// 					placeholder='Поиск...'
// 					startContent={<Search className='h-4 w-4' />}
// 					className='max-w-xs'
// 					onValueChange={onSearch}
// 				/>
// 				<Button color='primary' onClick={onCreate}>
// 					Создать
// 				</Button>
// 			</div>

// 			<Table aria-label='Data table'>
// 				<TableHeader>
// 					{columns.map(column => (
// 						<TableColumn
// 							key={String(column.key)}
// 							allowsSorting={column.sortable}
// 							onSort={() => column.sortable && onSort(column.key)}
// 						>
// 							{column.label}
// 						</TableColumn>
// 					))}
// 					<TableColumn>Действия</TableColumn>
// 				</TableHeader>
// 				<TableBody isLoading={loading} items={data}>
// 					{item => (
// 						<TableRow key={item.id}>
// 							{columns.map(column => (
// 								<TableCell key={String(column.key)}>
// 									{String(item[column.key])}
// 								</TableCell>
// 							))}
// 							<TableCell>
// 								<Dropdown>
// 									<DropdownTrigger>
// 										<Button variant='light' size='sm'>
// 											<ChevronDown className='h-4 w-4' />
// 										</Button>
// 									</DropdownTrigger>
// 									<DropdownMenu>
// 										<DropdownItem
// 											onClick={() => onEdit(item)}
// 										>
// 											Редактировать
// 										</DropdownItem>
// 										<DropdownItem
// 											color='danger'
// 											onClick={() => onDelete(item.id)}
// 										>
// 											Удалить
// 										</DropdownItem>
// 									</DropdownMenu>
// 								</Dropdown>
// 							</TableCell>
// 						</TableRow>
// 					)}
// 				</TableBody>
// 			</Table>

// 			<div className='flex items-center justify-between'>
// 				<Select
// 					className='w-32'
// 					selectedKeys={[String(pageSize)]}
// 					onChange={e => handlePageSizeChange(Number(e.target.value))}
// 				>
// 					{[10, 25, 50, 100].map(size => (
// 						<SelectItem key={String(size)} value={String(size)}>
// 							{size} строк
// 						</SelectItem>
// 					))}
// 				</Select>

// 				<Pagination
// 					total={Math.ceil(total / pageSize)}
// 					page={page}
// 					onChange={handlePageChange}
// 				/>
// 			</div>
// 		</div>
// 	)
// }
