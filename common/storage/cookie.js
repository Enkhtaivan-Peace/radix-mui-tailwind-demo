import { cookie } from 'next/headers'

export function getCookie(cookieName) {
    return cookie.get(cookieName)
}