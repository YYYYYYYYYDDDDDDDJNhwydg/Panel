export interface User {
	id: number
	name: string
	email: string
	role: 'admin' | 'user'
	avatar?: string
	createdAt: string
}

export interface AuthState {
	token: string | null
	user: User | null
	isAuthenticated: boolean
}

export interface LoginResponse {
	token: string
	user: {
		id: number
		name: string
		email: string
		role: 'admin' | 'user'
		avatar?: string
		createdAt: string
	}
}

export interface LoginCredentials {
	email: string
	password: string
}
