'use client'

import { Alert, Button, Card, Input, Spinner } from '@heroui/react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import { authService } from '@/shared/services'

import BTN from '../../../../public/BTX•.svg'
import styles from '../../../styles/modules/login.module.scss'

import { useAuthStore } from '@/stores/auth.store'

const loginSchema = z.object({
	email: z.string().min(1, 'Email обязателен').email('Неверный формат email'),
	password: z
		.string()
		.min(6, 'Пароль должен быть не менее 6 символов')
		.max(50, 'Пароль должен быть не более 50 символов')
})

type LoginForm = z.infer<typeof loginSchema>

export default function LoginPage() {
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState('')
	const [initializing, setInitializing] = useState(true)
	const { login, isAuthenticated } = useAuthStore()
	const router = useRouter()
	const searchParams = useSearchParams()
	const redirectTo = searchParams.get('redirect') || '/'

	const {
		register,
		handleSubmit,
		formState: { errors },
		setValue
	} = useForm<LoginForm>({
		resolver: zodResolver(loginSchema),
		defaultValues: {
			email: '',
			password: ''
		}
	})

	useEffect(() => {
		const checkAuth = async () => {
			if (isAuthenticated) {
				router.push(redirectTo)
			}
			setInitializing(false)
		}

		checkAuth()
	}, [isAuthenticated, router, redirectTo])

	const fillTestData = (role: 'admin' | 'user') => {
		if (role === 'admin') {
			setValue('email', 'emilys')
			setValue('password', 'emilyspass')
		}
	}

	const onSubmit = async (data: LoginForm) => {
		try {
			setLoading(true)
			setError('')

			// const mockLogin = async () => {
			// 	return new Promise<{ token: string; user: any }>(
			// 		(resolve, reject) => {
			// 			setTimeout(() => {
			// 				if (data.email.includes('admin')) {
			// 					resolve({
			// 						token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkFkbWluIiwiaWF0IjoxNTE2MjM5MDIyLCJyb2xlIjoiYWRtaW4ifQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
			// 						user: {
			// 							id: 1,
			// 							name: 'Администратор',
			// 							email: data.email,
			// 							role: 'admin',
			// 							avatar: 'https://i.pravatar.cc/150?u=admin',
			// 							createdAt: new Date().toISOString()
			// 						}
			// 					})
			// 				} else if (data.email.includes('user')) {
			// 					resolve({
			// 						token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IlVzZXIiLCJpYXQiOjE1MTYyMzkwMjIsInJvbGUiOiJ1c2VyIn0.4D8qLwBvPJZLw8h8qLwBvPJZLw8h8qLwBvPJZLw8h8',
			// 						user: {
			// 							id: 2,
			// 							name: 'Пользователь',
			// 							email: data.email,
			// 							role: 'user',
			// 							avatar: 'https://i.pravatar.cc/150?u=user',
			// 							createdAt: new Date().toISOString()
			// 						}
			// 					})
			// 				} else {
			// 					reject(new Error('Неверные учетные данные'))
			// 				}
			// 			}, 1000)
			// 		}
			// 	)
			// }

			// const response = await mockLogin()

			const response = await authService.login({
				email: data.email,
				password: data.password
			})

			await login(response.token, response.user)

			router.push(redirectTo)
			router.refresh()
		} catch (err: any) {
			setError(
				err.message || 'Ошибка авторизации. Проверьте email и пароль.'
			)
		} finally {
			setLoading(false)
		}
	}

	if (initializing) {
		return (
			<div className={styles.loginContainer}>
				<Spinner size='lg' />
			</div>
		)
	}

	return (
		<div className={styles.loginContainer}>
			<Card className={styles.loginCard}>
				<div className={styles.header}>
					<svg href='BTN'></svg>
					<h1 className={styles.title}>Панель администратора</h1>
					<p className={styles.subtitle}>
						Войдите в систему для продолжения
					</p>
				</div>

				<form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
					<Input
						{...register('email')}
						label='Имя пользователя'
						type='email'
						variant='bordered'
						placeholder='admin@example.com '
						errorMessage={errors.email?.message}
						isInvalid={!!errors.email}
						className={styles.input}
						disabled={loading}
					/>

					<Input
						{...register('password')}
						label='Пароль'
						type='password'
						variant='bordered'
						placeholder='Введите пароль'
						errorMessage={errors.password?.message}
						isInvalid={!!errors.password}
						className={styles.input}
						disabled={loading}
					/>

					{error && (
						<Alert
							variant='flat'
							color='danger'
							title='Ошибка авторизации'
							description={error}
							className={styles.alert}
						/>
					)}

					<div className={styles.testButtons}>
						<Button
							type='button'
							variant='flat'
							color='primary'
							size='sm'
							onPress={() => fillTestData('admin')}
							disabled={loading}
							className={styles.testButton}
						>
							Тест админа
						</Button>
					</div>

					<Button
						type='submit'
						color='primary'
						fullWidth
						isLoading={loading}
						className={styles.submitButton}
						disabled={loading}
					>
						{loading ? 'Вход...' : 'Войти'}
					</Button>
				</form>
			</Card>
		</div>
	)
}
