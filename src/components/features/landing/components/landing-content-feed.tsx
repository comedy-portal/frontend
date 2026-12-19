'use client'

import { LANDING_FEED_SIZE } from '@/utils/constants'
import { Order } from '@/utils/enums/common'
import { contentAPI } from '@/utils/redux/services/content/content.api'
import { ContentSortBy } from '@/utils/redux/services/content/content.types'

import { LandingContentScroller } from './landing-content-scroller'

type LandingContentFeedProps = {
    sortBy: ContentSortBy
    order: Order
    isNotWatchedOnly?: boolean
    isAuth: boolean
}

export const LandingContentFeed = ({ sortBy, order, isNotWatchedOnly = false, isAuth }: LandingContentFeedProps) => {
    const { data, isSuccess, isError } = contentAPI.useGetContentManyInfiniteQuery({
        sort_by: sortBy,
        order,
        take: LANDING_FEED_SIZE,
        not_watched: isNotWatchedOnly,
    })

    return (
        <LandingContentScroller items={data?.pages[0]?.items} isSuccess={isSuccess} isError={isError} isAuth={isAuth} />
    )
}
