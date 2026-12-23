import { Platform } from '@/utils/enums/common'
import { useAreMetaLinksAllowed } from '@/utils/hooks/use-are-meta-links-allowed'
import { PlatformLink } from '@/utils/types/common'

export const useVisibleLinks = (links: PlatformLink[]): PlatformLink[] => {
    const isInstagramAllowed = useAreMetaLinksAllowed()

    return links.filter(link => link.platform !== Platform.INSTAGRAM || isInstagramAllowed)
}
