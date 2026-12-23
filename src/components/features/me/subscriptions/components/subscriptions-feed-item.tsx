import Link from 'next/link'

import { SubscriptionBell } from '@/components/features/common/subscription-bell'
import { ImageWithFallback } from '@/components/ui/image-with-fallback'
import { SubscriptionType } from '@/utils/enums/common'
import { assetsUrlBuilder } from '@/utils/helpers/assets-url-builder'
import { pluralizeRu } from '@/utils/helpers/plural'
import { buildComedianUrl, buildContentUrl, buildGroupUrl } from '@/utils/helpers/urls'
import { SubscriptionEntity } from '@/utils/types/subscription'

type SubscriptionsFeedItemProps = {
    subscription: SubscriptionEntity
}

export const SubscriptionsFeedItem = ({ subscription }: SubscriptionsFeedItemProps) => {
    const { type, entity } = subscription
    const { latestContent, contentCount } = entity
    const isGroup = type === SubscriptionType.GROUP
    const href = isGroup ? buildGroupUrl(entity.slug) : buildComedianUrl(entity.slug)
    const contentLabel = isGroup ? 'шоу' : pluralizeRu(contentCount, ['выступление', 'выступления', 'выступлений'])

    return (
        <article className="flex gap-x-4 rounded-lg bg-white p-4">
            <Link href={href} className="shrink-0">
                <ImageWithFallback
                    src={assetsUrlBuilder(isGroup ? 'groups' : 'comedians', `${entity.slug}.jpg`)}
                    alt={entity.name}
                    width={80}
                    height={80}
                    className="size-20 rounded-lg"
                />
            </Link>

            <div className="flex min-w-0 flex-1 flex-col justify-between">
                <div className="flex flex-col items-start">
                    {/* A long name is cut before the foreign agent mark, which always stays visible */}
                    <Link href={href} className="flex max-w-full font-semibold text-gray-700 hover:text-gray-950">
                        <span className="truncate">{entity.name}</span>
                        {entity.isAgent ? <span className="shrink-0">&nbsp;*</span> : null}
                    </Link>

                    {latestContent ? (
                        <Link
                            href={buildContentUrl(latestContent.type, latestContent.id)}
                            className="line-clamp-1 text-sm break-all text-gray-700 hover:text-gray-950"
                        >
                            Последнее «{latestContent.name}» ({latestContent.year})
                        </Link>
                    ) : null}
                </div>

                <div className="flex items-center justify-between gap-x-4">
                    <span className="text-sm text-gray-500">
                        {isGroup ? 'Группа' : 'Комик'}
                        {contentCount > 0 ? ` · ${contentCount} ${contentLabel}` : null}
                    </span>

                    <SubscriptionBell id={entity.id} type={type} isAuth isSubscribed />
                </div>
            </div>
        </article>
    )
}
