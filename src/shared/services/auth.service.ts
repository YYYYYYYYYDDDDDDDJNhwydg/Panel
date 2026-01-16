import { deleteCookie, getCookie, setCookie } from '@/utils/cookies'

import { LoginCredentials, LoginResponse } from '../type/auth/login'

import { api } from './api'

export const authService = {
	async login(credentials: LoginCredentials): Promise<LoginResponse> {
		try {
			const response = await api.post<LoginResponse>(
				'https://test-api.live-server.xyz/auth/login',
				credentials
			)

			if (response.data.token) {
				setCookie('token', response.data.token, 7)

				localStorage.setItem('user', JSON.stringify(response.data.user))
			}

			return response.data
		} catch (error) {
			throw new Error('Ошибка авторизации')
		}
	},

	logout(): void {
		deleteCookie('token')
		localStorage.removeItem('user')
	},

	getToken(): string | null {
		return getCookie('token')
	},

	async validateToken(token: string): Promise<boolean> {
		try {
			const response = await api.get(
				'https://test-api.live-server.xyz/auth/validate',
				{
					headers: {
						Authorization: `Bearer ${token}`
					}
				}
			)
			return response.status === 200
		} catch {
			return false
		}
	},

	async getProfile(): Promise<LoginResponse['user']> {
		const token = this.getToken()
		if (!token) {
			throw new Error('Токен не найден')
		}

		try {
			const response = await api.get<LoginResponse['user']>(
				'https://test-api.live-server.xyz/auth/profile',
				{
					headers: {
						Authorization: `Bearer ${token}`
					}
				}
			)
			return response.data
		} catch (error) {
			throw new Error('Ошибка получения профиля')
		}
	}
}
