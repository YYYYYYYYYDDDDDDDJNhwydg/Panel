export interface Post {
	id: number
	title: string
	body: string
	userId: number
	createdAt: string
	comments?: Comment[]
}

export interface Comment {
	id: number
	postId: number
	name: string
	email: string
	body: string
}

export interface SidebarItem {
	name: string
	href: string
	icon: React.ReactNode
	badge?: number
}

// export interface TableState<T> {
// 	data: T[]
// 	loading: boolean
// 	page: number
// 	pageSize: number
// 	total: number
// 	search: string
// 	sortBy: keyof T
// 	sortOrder: 'asc' | 'desc'
// }
