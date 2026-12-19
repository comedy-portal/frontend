import { Platform } from '@/utils/enums/common'
import { getPlatformUrl } from '@/utils/helpers/links'
import { useAreMetaLinksAllowed } from '@/utils/hooks/use-are-meta-links-allowed'
import { PlatformLink } from '@/utils/types/common'

import { IconLink } from './icon-link'

const PLATFORM_ICONS: Record<Platform, string> = {
    [Platform.BOOSTY]: '/icons/brand/boosty.svg',
    [Platform.INSTAGRAM]: '/icons/brand/instagram.svg',
    [Platform.OTHER]: '/icons/brand/other.svg',
    [Platform.PATREON]: '/icons/brand/patreon.svg',
    [Platform.SPECIALS_COMEDY]: '/icons/brand/other.svg',
    [Platform.SPOTIFY]: '/icons/brand/spotify.svg',
    [Platform.TELEGRAM]: '/icons/brand/telegram.svg',
    [Platform.THREADS]: '/icons/brand/threads.svg',
    [Platform.TIKTOK]: '/icons/brand/tiktok.svg',
    [Platform.VK]: '/icons/brand/vk.svg',
    [Platform.YOUTUBE]: '/icons/brand/youtube.svg',
}

type LinksBlockProps = {
    caption: string
    links: PlatformLink[]
}

export const LinksBlock = ({ caption, links }: LinksBlockProps) => {
    const isInstagramAllowed = useAreMetaLinksAllowed()

    const visibleLinks = links.filter(link => link.platform !== Platform.INSTAGRAM || isInstagramAllowed)

    if (visibleLinks.length === 0) {
        return null
    }

    return (
        <section className="space-y-4">
            <h3 className="font-semibold">{caption}</h3>
            <div className="space-y-2">
                {visibleLinks.map(link => {
                    const platformData = getPlatformUrl(link)

                    if (!platformData) {
                        return null
                    }

                    return (
                        <div key={`link-block-${link.platform}-${link.identifier}`}>
                            <IconLink
                                href={platformData.href}
                                icon={PLATFORM_ICONS[link.platform]}
                                label={platformData.label}
                            />
                        </div>
                    )
                })}
            </div>
        </section>
    )
}
