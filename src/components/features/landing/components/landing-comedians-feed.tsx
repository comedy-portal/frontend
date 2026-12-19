'use client'

import { ComedianBlock } from '@/components/features/common/comedian-block/comedian-block'
import { CommonError } from '@/components/ui/common-error'
import { HorizontalScroller } from '@/components/ui/horizontal-scroller'
import { LANDING_FEED_SIZE } from '@/utils/constants'
import { Order } from '@/utils/enums/common'
import { comediansAPI } from '@/utils/redux/services/comedians/comedians.api'
import { ComedianSortBy } from '@/utils/redux/services/comedians/comedians.types'

import { LandingComediansFeedSkeleton } from './landing-comedians-feed-skeleton'

export const LandingComediansFeed = () => {
    const { data, isSuccess, isError } = comediansAPI.useGetComediansInfiniteQuery({
        sort_by: ComedianSortBy.CREATED_AT,
        order: Order.DESC,
        take: LANDING_FEED_SIZE,
    })

    if (isError) {
        return <CommonError />
    }

    const items = data?.pages[0]?.items

    if (!isSuccess || !items) {
        return <LandingComediansFeedSkeleton />
    }

    if (items.length === 0) {
        return null
    }

    return (
        <HorizontalScroller className="grid auto-cols-[minmax(230px,1fr)] grid-flow-col gap-4">
            {items.map(item => (
                <ComedianBlock
                    key={`landing-comedians-feed-item-${item.slug}`}
                    slug={item.slug}
                    name={item.name}
                    surname={item.surname}
                    type="comedians"
                    isAgent={item.isAgent}
                />
            ))}
        </HorizontalScroller>
    )
}
