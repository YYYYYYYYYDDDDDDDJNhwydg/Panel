import axios from 'axios'

const API_BASE_URL = 'https://test-api.live-server.xyz'

export const api = axios.create({
	baseURL: API_BASE_URL,
	headers: {
		'Content-Type': 'application/json'
	}
})

api.interceptors.request.use(config => {
	const token = document.cookie
		.split('; ')
		.find(row => row.startsWith('token='))
		?.split('=')[1]

	if (token) {
		config.headers.Authorization = `Bearer ${token}`
	}
	return config
})

// api.interceptors.request.use(config => {
// 	const token = localStorage.getItem('token')
// 	if (token) {
// 		config.headers.Authorization = `Bearer ${token}`
// 	}
// 	return config
// })
