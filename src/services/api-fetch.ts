import { notFound } from 'next/navigation'

type ApiFetchOptions = {
    // Seconds the response may be served from the Next.js data cache
    revalidate?: number
}

// Server-side fetch of public API data. A missing entity renders the 404 page with a real 404 status
export const apiFetch = async <T>(path: string, { revalidate }: ApiFetchOptions = {}): Promise<T> => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, {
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
