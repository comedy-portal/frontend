import { cookies } from 'next/headers'

import { API_URL } from '@/utils/constants'

const SILENT_AUTH_STATUSES = new Set([401, 403, 404])

export const authFetch = async <T>(path: string): Promise<T | null> => {
    const cookieStore = await cookies()
    const accessToken = cookieStore.get('sAccessToken')?.value

    if (!accessToken) {
        return null
    }

    const response = await fetch(`${API_URL}${path}`, {
        cache: 'no-store',
        headers: {
            Authorization: `Bearer ${accessToken}`,
        },
    })

    if (SILENT_AUTH_STATUSES.has(response.status)) {
        return null
    }

    if (!response.ok) {
        console.error('Failed to fetch user data', response.status, await response.text())
        return null
    }

    return response.json()
}
