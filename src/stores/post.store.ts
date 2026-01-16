import { create } from 'zustand'

import { postService } from '@/shared/services'
import { Post } from '@/shared/type'

interface PostStore {
	posts: Post[]
	selectedPost: Post | null
	loading: boolean
	error: string | null
	page: number
	pageSize: number
	total: number
	search: string

	fetchPosts: (params?: {
		page?: number
		pageSize?: number
		search?: string
	}) => Promise<void>

	fetchPostById: (id: number) => Promise<Post>
	fetchComments: (postId: number) => Promise<Comment[]>
	setSelectedPost: (post: Post | null) => void
	setPage: (page: number) => void
	setPageSize: (pageSize: number) => void
	setSearch: (search: string) => void
	clearError: () => void
}

export const usePostStore = create<PostStore>((set, get) => ({
	posts: [],
	selectedPost: null,
	loading: false,
	error: null,
	page: 1,
	pageSize: 10,
	total: 0,
	search: '',

	fetchPosts: async (params = {}) => {
		if (get().loading) return

		try {
			set({ loading: true, error: null })

			const page = params.page || get().page
			const pageSize = params.pageSize || get().pageSize
			const search =
				params.search !== undefined ? params.search : get().search

			const response = await postService.getPosts({
				page,
				pageSize,
				search
			})

			set({
				posts: response.data,
				total: response.total,
				page,
				pageSize,
				search,
				loading: false
			})
		} catch (error: any) {
			set({
				error: error.message || 'Ошибка загрузки постов',
				loading: false
			})
		}
	},

	fetchPostById: async (id: number) => {
		try {
			set({ loading: true })
			const post = await postService.getPostById(id)
			set({ selectedPost: post, loading: false })
			return post
		} catch (error: any) {
			set({ error: error.message, loading: false })
			throw error
		}
	},

	fetchComments: async (postId: number) => {
		try {
			return await postService.getComments(postId)
		} catch (error: any) {
			set({ error: error.message })
			throw error
		}
	},

	setSelectedPost: post => set({ selectedPost: post }),
	setPage: page => set({ page }),
	setPageSize: pageSize => set({ pageSize }),
	setSearch: search => set({ search }),
	clearError: () => set({ error: null })
}))
