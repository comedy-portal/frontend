'use client'

import { ComedianBlock } from '@/components/features/common/comedian-block/comedian-block'
import { CommonError } from '@/components/ui/common-error'
import { EmptyMessage } from '@/components/ui/empty-message'
import { HorizontalScroller } from '@/components/ui/horizontal-scroller'
import { comediansAPI } from '@/redux/services/comedians/comedians.api'
import { ComedianSortBy } from '@/redux/services/comedians/comedians.types'
import { LANDING_FEED_SIZE } from '@/utils/constants'
import { Order } from '@/utils/enums/common'

import { LandingComediansFeedSkeleton } from './landing-comedians-feed-skeleton'

type LandingComediansFeedProps = {
    isAuth: boolean
}

export const LandingComediansFeed = ({ isAuth }: LandingComediansFeedProps) => {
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
        return (
            <EmptyMessage>
                Комиков пока нет.
                <br />
                Загляните позже, они появятся здесь.
            </EmptyMessage>
        )
    }

    return (
        <HorizontalScroller className="grid auto-cols-[minmax(230px,1fr)] grid-flow-col gap-4">
            {items.map(item => (
                <ComedianBlock
                    key={`landing-comedians-feed-item-${item.slug}`}
                    id={item.id}
                    slug={item.slug}
                    name={item.name}
                    surname={item.surname}
                    type="comedians"
                    isAgent={item.isAgent}
                    isAuth={isAuth}
                    isSubscribed={(item.comedianSubscriptions?.length ?? 0) > 0}
                />
            ))}
        </HorizontalScroller>
    )
}
