import { Post } from '../type'

import { api } from './api'

interface PostsResponse {
	data: Post[]
	total: number
	page: number
	pageSize: number
}

export const postService = {
	async getPosts(params?: {
		page?: number
		pageSize?: number
		search?: string
	}): Promise<PostsResponse> {
		try {
			const response = await api.get<Post[]>(
				'https://test-api.live-server.xyz/posts',
				{
					params: {
						_page: params?.page || 1,
						_limit: params?.pageSize || 10,
						q: params?.search || ''
					}
				}
			)

			const posts = response.data.map(post => ({
				...post,
				createdAt: new Date().toISOString()
			}))

			return {
				data: posts,
				total: 100,
				page: params?.page || 1,
				pageSize: params?.pageSize || 10
			}
		} catch (error) {
			throw new Error('Ошибка загрузки постов')
		}
	},

	async getPostById(id: number): Promise<Post> {
		try {
			const response = await api.get<Post>(
				`https://test-api.live-server.xyz/posts/${id}`
			)
			return response.data
		} catch (error) {
			throw new Error('Ошибка загрузки поста')
		}
	},

	async getComments(postId: number): Promise<Comment[]> {
		try {
			const response = await api.get<Comment[]>(
				`https://test-api.live-server.xyz/posts/${postId}/comments`
			)
			return response.data
		} catch (error) {
			throw new Error('Ошибка загрузки комментариев')
		}
	},

	async createPost(post: Omit<Post, 'id' | 'createdAt'>): Promise<Post> {
		try {
			const response = await api.post<Post>(
				'https://test-api.live-server.xyz/posts',
				{
					...post,
					createdAt: new Date().toISOString()
				}
			)
			return response.data
		} catch (error) {
			throw new Error('Ошибка создания поста')
		}
	},

	async updatePost(id: number, post: Partial<Post>): Promise<Post> {
		try {
			const response = await api.put<Post>(
				`https://test-api.live-server.xyz/posts/${id}`,
				post
			)
			return response.data
		} catch (error) {
			throw new Error('Ошибка обновления поста')
		}
	},

	async deletePost(id: number): Promise<void> {
		try {
			await api.delete(`https://test-api.live-server.xyz/posts/${id}`)
		} catch (error) {
			throw new Error('Ошибка удаления поста')
		}
	}
}
