import { getYoutubeStatus } from '@/services/youtube/youtube'
import { getPlatformUrl, getVkEmbedUrl, getYoutubeEmbedUrl } from '@/utils/helpers/links'
import { PlatformLink } from '@/utils/types/common'
import { ContentPlayback } from '@/utils/types/content'

// The first match wins: the YouTube player, the VK player, the links to open on their own sites
export const getContentPlayback = async (links: PlatformLink[] = []): Promise<ContentPlayback> => {
    const openLinks: PlatformLink[] = []

    for (const link of links) {
        const embedUrl = getYoutubeEmbedUrl(link)
        const pageUrl = getPlatformUrl(link)?.href

        if (!pageUrl) {
            continue
        }

        const status = embedUrl ? await getYoutubeStatus(pageUrl) : null

        if (embedUrl && status === 'available') {
            return { type: 'player', embedUrl }
        }

        if (status !== 'closed') {
            openLinks.push(link)
        }
    }

    const vkEmbedUrl = openLinks.map(getVkEmbedUrl).find(url => url !== null)

    return vkEmbedUrl ? { type: 'player', embedUrl: vkEmbedUrl } : { type: 'links', links: openLinks }
}
