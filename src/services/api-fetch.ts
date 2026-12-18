import { notFound } from 'next/navigation'

import { API_URL } from '@/utils/constants'

type ApiFetchOptions = {
    revalidate?: number
}

export const apiFetch = async <T>(path: string, { revalidate }: ApiFetchOptions = {}): Promise<T> => {
    const response = await fetch(`${API_URL}${path}`, {
        ...(revalidate === undefined ? {} : { next: { revalidate } }),
    })

    if (response.status === 404) {
        notFound()
    }

    if (!response.ok) {
        throw new Error(`Failed to fetch ${path}: ${response.status} ${response.statusText}`)
    }

    return response.json()
}
