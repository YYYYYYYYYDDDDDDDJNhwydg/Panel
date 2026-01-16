import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import { authService } from '@/shared/services/auth.service'
import { AuthState, User } from '@/shared/type'

import { setCookie } from '@/utils/cookies'

interface AuthStore extends AuthState {
	initialize: () => Promise<void>
	login: (token: string, user: User) => Promise<void>
	logout: () => void
	setUser: (user: User) => void
	checkAuth: () => Promise<boolean>
}

export const useAuthStore = create<AuthStore>()(
	persist(
		(set, get) => ({
			token: null,
			user: null,
			isAuthenticated: false,

			initialize: async () => {
				const token = authService.getToken()
				if (token) {
					try {
						const isValid = await authService.validateToken(token)
						if (isValid) {
							const user = await authService.getProfile()
							set({ token, user, isAuthenticated: true })
						} else {
							authService.logout()
							set({
								token: null,
								user: null,
								isAuthenticated: false
							})
						}
					} catch {
						authService.logout()
						set({ token: null, user: null, isAuthenticated: false })
					}
				}
			},

			login: async (token: string, user: User) => {
				setCookie('token', token, 7)
				localStorage.setItem('user', JSON.stringify(user))
				set({ token, user, isAuthenticated: true })
			},

			logout: () => {
				authService.logout()
				set({ token: null, user: null, isAuthenticated: false })
			},

			setUser: user => set({ user }),

			checkAuth: async () => {
				const token = authService.getToken()
				if (!token) {
					set({ token: null, user: null, isAuthenticated: false })
					return false
				}

				try {
					const isValid = await authService.validateToken(token)
					if (isValid && !get().isAuthenticated) {
						const user = await authService.getProfile()
						set({ token, user, isAuthenticated: true })
					}
					return isValid
				} catch {
					set({ token: null, user: null, isAuthenticated: false })
					return false
				}
			}
		}),
		{
			name: 'auth-storage',
			partialize: state => ({
				user: state.user,
				isAuthenticated: state.isAuthenticated
			})
		}
	)
)
