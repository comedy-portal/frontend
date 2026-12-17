'use client'

import { useState } from 'react'

import { BellOffIcon } from 'lucide-react'

import Link from 'next/link'
import { useRouter } from 'next/navigation'

import { useToast } from '@/components/providers/toast-provider'
import { Button } from '@/components/ui/forms/button'
import { ImageWithFallback } from '@/components/ui/image-with-fallback'
import { messages } from '@/messages'
import { AssetCategory, assetsUrlBuilder } from '@/utils/helpers/assets-url-builder'
import { buildComedianUrl, buildGroupUrl, buildVenueUrl } from '@/utils/helpers/urls'
import { subscriptionsAPI } from '@/utils/redux/services/subscriptions/subscriptions.api'
import { SubscriptionType } from '@/utils/redux/services/subscriptions/subscriptions.types'

const ASSET_CATEGORY_BY_SUBSCRIPTION_TYPE: Record<SubscriptionType, AssetCategory> = {
    [SubscriptionType.COMEDIAN]: 'comedians',
    [SubscriptionType.GROUP]: 'groups',
    [SubscriptionType.VENUE]: 'venues',
}

const URL_BUILDER_BY_SUBSCRIPTION_TYPE: Record<SubscriptionType, (slug: string) => string> = {
    [SubscriptionType.COMEDIAN]: buildComedianUrl,
    [SubscriptionType.GROUP]: buildGroupUrl,
    [SubscriptionType.VENUE]: buildVenueUrl,
}

type SubscriptionsFeedItemProps = {
    id: number
    slug: string
    name: string
    type: SubscriptionType
}

export const SubscriptionsFeedItem = ({ id, slug, name, type }: SubscriptionsFeedItemProps) => {
    const router = useRouter()
    const toast = useToast()

    const [isUnsubscribing, setIsUnsubscribing] = useState(false)

    const [unsubscribe] = subscriptionsAPI.useUnsubscribeMutation()

    const href = URL_BUILDER_BY_SUBSCRIPTION_TYPE[type](slug)

    const handleUnsubscribe = async () => {
        setIsUnsubscribing(true)

        try {
            await unsubscribe({ id, type }).unwrap()
            router.refresh()
        } catch (error) {
            console.error('Failed to unsubscribe', error)
            toast.error(messages.COMMON_ERROR, messages.COMMON_ERROR_MESSAGE)
        } finally {
            setIsUnsubscribing(false)
        }
    }

    return (
        <div className="flex gap-x-4 rounded-lg bg-white p-4">
            <Link href={href}>
                <ImageWithFallback
                    src={assetsUrlBuilder(ASSET_CATEGORY_BY_SUBSCRIPTION_TYPE[type], `${slug}.jpg`)}
                    alt={name}
                    width={80}
                    height={80}
                    className="h-20 w-20 shrink-0 rounded-lg"
                />
            </Link>
            <div className="sm:flex sm:flex-1 sm:items-center sm:justify-between">
                <Link href={href} className="mt-1 mb-2 inline-block align-top text-lg font-bold sm:mb-0">
                    {name}
                </Link>
                <Button
                    size="sm"
                    variant="outline"
                    disabled={isUnsubscribing}
                    className="flex items-center justify-center gap-x-2"
                    onClick={handleUnsubscribe}
                >
                    <BellOffIcon size={16} /> Убрать из подписок
                </Button>
            </div>
        </div>
    )
}
