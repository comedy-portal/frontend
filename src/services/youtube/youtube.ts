import { cache } from 'react'

import { unstable_cache } from 'next/cache'

// `embedDisabled` is a video its author allows to watch only on YouTube, `closed` is a private or deleted one
export type YoutubeStatus = 'available' | 'embedDisabled' | 'closed'

const OEMBED_URL = 'https://www.youtube.com/oembed'
const REQUEST_TIMEOUT_MS = 3000
const STATUS_REVALIDATE_SECONDS = 7 * 24 * 60 * 60
const UNAVAILABLE_STATUS_REVALIDATE_SECONDS = 24 * 60 * 60

// `cache` shares the answer between the metadata and the page of one request
export const getYoutubeStatus = cache(async (url: string): Promise<YoutubeStatus> => {
    try {
        const status = await getWeeklyStatus(url)

        // An unavailable video may open again, so it is checked more often
        return status === 'available' ? status : await getDailyStatus(url)
    } catch (error) {
        // Errors are not cached: the video counts as available and the next visit checks it again
        console.error('Failed to check the YouTube video', url, error)
        return 'available'
    }
})

const requestYoutubeStatus = async (url: string): Promise<YoutubeStatus> => {
    const response = await fetch(`${OEMBED_URL}?${new URLSearchParams({ format: 'json', url })}`, {
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    })

    switch (response.status) {
        case 200:
            return 'available'
        case 401:
            return 'embedDisabled'
        case 400:
        case 403:
        case 404:
            return 'closed'
        default:
            throw new Error(`YouTube oEmbed responded with ${response.status}`)
    }
}

// The cache of `fetch` keeps only 200 responses, `unstable_cache` keeps the other answers too. It is shared by all visitors
const getWeeklyStatus = unstable_cache(requestYoutubeStatus, ['youtube-status-weekly'], {
    revalidate: STATUS_REVALIDATE_SECONDS,
})

const getDailyStatus = unstable_cache(requestYoutubeStatus, ['youtube-status-daily'], {
    revalidate: UNAVAILABLE_STATUS_REVALIDATE_SECONDS,
})
