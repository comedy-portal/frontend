import Link from 'next/link'

import { SubscriptionBell } from '@/components/features/common/subscription-bell'
import { ImageWithFallback } from '@/components/ui/image-with-fallback'
import { SubscriptionType } from '@/utils/enums/common'
import { assetsUrlBuilder } from '@/utils/helpers/assets-url-builder'
import { buildComedianUrl, buildGroupUrl } from '@/utils/helpers/urls'

type ComedianBlockProps = {
    id: number
    slug: string
    name: string
    surname?: string
    type: 'comedians' | 'groups'
    isAgent?: boolean
    isAuth: boolean
    isSubscribed: boolean
    shouldOpenInNewTab?: boolean
}

export const ComedianBlock = ({
    id,
    slug,
    name,
    surname,
    type,
    isAgent,
    isAuth,
    isSubscribed,
    shouldOpenInNewTab,
}: ComedianBlockProps) => {
    const isGroup = type === 'groups'
    const href = isGroup ? buildGroupUrl(slug) : buildComedianUrl(slug)
    const fullName = surname ? `${name} ${surname}` : name

    return (
        <div className="flex h-full flex-col rounded-lg bg-white">
            <Link href={href} target={shouldOpenInNewTab ? '_blank' : undefined}>
                <ImageWithFallback
                    src={assetsUrlBuilder(type, `${slug}.jpg`)}
                    alt={fullName}
                    width={240}
                    height={240}
                    className="aspect-square w-full rounded-t-lg"
                />
            </Link>

            <div className="flex flex-col gap-y-3 p-3 sm:px-4 sm:pb-4">
                {/* A long name is cut before the foreign agent mark, which always stays visible */}
                <Link
                    href={href}
                    title={fullName}
                    className="flex text-sm font-semibold text-gray-700 hover:text-gray-950 sm:text-base"
                    target={shouldOpenInNewTab ? '_blank' : undefined}
                >
                    <span className="truncate">{fullName}</span>
                    {isAgent ? <span className="shrink-0">&nbsp;*</span> : null}
                </Link>

                <div className="flex items-center justify-between gap-x-4">
                    <span className="text-sm text-gray-500">{isGroup ? 'Группа' : 'Комик'}</span>

                    <SubscriptionBell
                        id={id}
                        type={isGroup ? SubscriptionType.GROUP : SubscriptionType.COMEDIAN}
                        isAuth={isAuth}
                        isSubscribed={isSubscribed}
                    />
                </div>
            </div>
        </div>
    )
}
