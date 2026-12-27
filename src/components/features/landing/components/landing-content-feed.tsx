'use client'

import { contentAPI } from '@/redux/services/content/content.api'
import { ContentSortBy } from '@/redux/services/content/content.types'
import { LANDING_FEED_SIZE } from '@/utils/constants'
import { Order } from '@/utils/enums/common'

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
        <LandingContentScroller
            items={data?.pages[0]?.items}
            emptyMessage={
                isAuth && isNotWatchedOnly ? (
                    <>
                        Вы&nbsp;уже оценили всё, что есть на&nbsp;сайте.
                        <br />
                        Новые выступления появятся здесь.
                    </>
                ) : (
                    <>
                        Выступлений пока нет.
                        <br />
                        Загляните позже, они появятся здесь.
                    </>
                )
            }
            isSuccess={isSuccess}
            isError={isError}
            isAuth={isAuth}
        />
    )
}
