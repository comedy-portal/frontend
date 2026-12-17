'use client'

import Image from 'next/image'

import { Platform } from '@/utils/enums/common'
import { getPlatformUrl } from '@/utils/helpers/links'
import { internalApi } from '@/utils/redux/services/internal/internal.api'
import { ILink } from '@/utils/types/common'

import { ExternalLink } from './external-link'

type LinksBlockProps = {
    caption: string
    links: ILink[]
}

// Icons from https://allsvgicons.com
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

export const LinksBlock = ({ caption, links }: LinksBlockProps) => {
    const { data, isSuccess } = internalApi.useGetEdgeGeoQuery()

    // Instagram links are hidden for visitors from Russia; until the country is known (and on the server)
    // they are left out, so the rest of the links are rendered for search engines too
    const isInstagramAllowed = isSuccess && data.countryCode?.toUpperCase() !== 'RU'

    const visibleLinks = links.filter(link => link.platform !== Platform.INSTAGRAM || isInstagramAllowed)

    if (visibleLinks.length === 0) {
        return null
    }

    return (
        <section className="space-y-4">
            <h3 className="font-bold">{caption}</h3>
            <div className="space-y-2">
                {visibleLinks.map(link => {
                    const platformData = getPlatformUrl(link)

                    if (!platformData) {
                        return null
                    }

                    return (
                        <div key={`link-block-${link.platform}-${link.identifier}`}>
                            <ExternalLink
                                href={platformData.href}
                                className="gap-x-2 text-blue-500 hover:text-blue-700"
                            >
                                <Image
                                    src={PLATFORM_ICONS[link.platform]}
                                    alt=""
                                    aria-hidden="true"
                                    width={24}
                                    height={24}
                                    className="shrink-0"
                                />
                                <span>{platformData.label}</span>
                            </ExternalLink>
                        </div>
                    )
                })}
            </div>
        </section>
    )
}
