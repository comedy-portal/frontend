import { Platform } from '@/utils/enums/common'
import { PlatformLink } from '@/utils/types/common'

const YOUTUBE_EMBED_URL = 'https://www.youtube-nocookie.com/embed'
// The player opens by a click on the cover, so it starts at once
const YOUTUBE_PLAYER_PARAMS = 'autoplay=1&playsinline=1&rel=0'
const YOUTUBE_ID_REGEX = /^[\w-]+$/
const VK_EMBED_URL = 'https://vk.com/video_ext.php'
const WEB_URL_REGEX = /^https?:\/\//i
const VK_VIDEO_REGEX = /^video(-?\d+)_(\d+)$/

export const getPlatformUrl = ({ platform, identifier }: PlatformLink) => {
    switch (platform) {
        case Platform.YOUTUBE:
            return { href: `https://www.youtube.com/${identifier}`, label: 'YouTube' }
        case Platform.THREADS:
            return { href: `https://www.threads.net/@${identifier}`, label: 'Threads' }
        case Platform.TIKTOK:
            return { href: `https://www.tiktok.com/${identifier}`, label: 'TikTok' }
        case Platform.INSTAGRAM:
            return { href: `https://www.instagram.com/${identifier}`, label: 'Instagram' }
        case Platform.TELEGRAM:
            return { href: `https://t.me/${identifier}`, label: 'Telegram' }
        case Platform.PATREON:
            return { href: `https://www.patreon.com/${identifier}`, label: 'Patreon' }
        case Platform.VK:
            return { href: `https://vk.com/${identifier}`, label: 'VK' }
        case Platform.BOOSTY:
            return { href: `https://boosty.to/${identifier}`, label: 'Boosty' }
        case Platform.SPECIALS_COMEDY:
            return { href: `https://specialscomedy.com/concert/${identifier}`, label: 'Specials Comedy' }
        case Platform.SPOTIFY:
            return { href: `https://open.spotify.com/show/${identifier}`, label: 'Spotify' }
        case Platform.OTHER:
            // The whole address comes from the data, so `javascript:` and other schemes are not links
            return WEB_URL_REGEX.test(identifier) ? { href: identifier, label: getSiteName(identifier) } : null
        default:
            return null
    }
}

// The player of a YouTube video (`watch?v=ID`) or playlist (`playlist?list=ID`), `null` for a channel and other platforms
export const getYoutubeEmbedUrl = ({ platform, identifier }: PlatformLink): string | null => {
    const [path, query] = identifier.split('?')
    const params = new URLSearchParams(query)
    const videoId = params.get('v')
    const playlistId = params.get('list')

    if (platform !== Platform.YOUTUBE) {
        return null
    }

    if (path === 'watch' && videoId && YOUTUBE_ID_REGEX.test(videoId)) {
        return `${YOUTUBE_EMBED_URL}/${videoId}?${YOUTUBE_PLAYER_PARAMS}`
    }

    if (path === 'playlist' && playlistId && YOUTUBE_ID_REGEX.test(playlistId)) {
        return `${YOUTUBE_EMBED_URL}/videoseries?list=${playlistId}&${YOUTUBE_PLAYER_PARAMS}`
    }

    return null
}

// The player of a VK video (`video-OWNER_ID`), `null` for a playlist, which VK does not embed, and other platforms
export const getVkEmbedUrl = ({ platform, identifier }: PlatformLink): string | null => {
    const match = platform === Platform.VK ? identifier.match(VK_VIDEO_REGEX) : null

    return match ? `${VK_EMBED_URL}?oid=${match[1]}&id=${match[2]}&hd=2&autoplay=1` : null
}

// `soundstream.media` for `https://www.soundstream.media/playlist/1`. Not `new URL()`: it turns Cyrillic domains into Punycode
const getSiteName = (url: string): string => {
    return url.replace(/^https?:\/\/(www\.)?/i, '').split(/[/?#]/)[0]
}
