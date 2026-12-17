import { cookies } from 'next/headers'

const SILENT_AUTH_STATUSES = new Set([401, 403, 404])

// Server-side fetch on behalf of the signed-in user; returns null when there is no valid session
export const authFetch = async <T>(path: string): Promise<T | null> => {
    const cookieStore = await cookies()
    const accessToken = cookieStore.get('sAccessToken')?.value

    if (!accessToken) {
        return null
    }

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, {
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
