import { Platform } from '@/utils/enums/common'
import { PlatformLink } from '@/utils/types/common'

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
            return { href: identifier, label: 'Ссылка' }
        default:
            return null
    }
}
