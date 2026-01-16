export const setCookie = (name: string, value: string, days: number): void => {
	const expires = new Date()
	expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000)
	document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/;SameSite=Strict`
}

export const getCookie = (name: string): string | null => {
	const cookies = document.cookie.split(';')
	for (const cookie of cookies) {
		const [cookieName, cookieValue] = cookie.trim().split('=')
		if (cookieName === name) {
			return decodeURIComponent(cookieValue)
		}
	}
	return null
}

export const deleteCookie = (name: string): void => {
	document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`
}

export const hasCookie = (name: string): boolean => {
	return getCookie(name) !== null
}
