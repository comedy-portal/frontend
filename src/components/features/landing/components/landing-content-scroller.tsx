'use client'

import ScrollContainer from 'react-indiana-drag-scroll'

import { ContentBlock } from '@/components/features/common/content-block/content-block'
import { CommonError } from '@/components/ui/common-error'
import { EmptyMessage } from '@/components/ui/empty-message'
import { getAuthorDisplayNameForContent } from '@/utils/helpers/authors'
import { IContent } from '@/utils/types/content'

import { LandingContentFeedSkeleton } from './landing-content-feed-skeleton'

type LandingContentScrollerProps = {
    items: IContent[] | undefined
    isSuccess: boolean
    isError: boolean
    isNumbered?: boolean
    isAuth: boolean
}

export const LandingContentScroller = ({
    items,
    isSuccess,
    isError,
    isNumbered,
    isAuth,
}: LandingContentScrollerProps) => {
    if (isError) {
        return <CommonError />
    }

    if (!isSuccess || !items) {
        return <LandingContentFeedSkeleton />
    }

    if (items.length === 0) {
        return (
            <EmptyMessage>
                Контент в этой категории пока отсутствует.
                <br />
                Попробуйте зайти позже.
            </EmptyMessage>
        )
    }

    return (
        <ScrollContainer className="grid auto-cols-[300px] grid-flow-col gap-3 overflow-x-auto">
            {items.map((item, index) => (
                <ContentBlock
                    key={`landing-content-feed-item-${item.id}`}
                    id={item.id}
                    name={isNumbered ? `${index + 1}. ${item.name}` : item.name}
                    type={item.type}
                    year={item.year}
                    duration={item.duration}
                    avgRating={item.rating.avgRating}
                    myRating={item.reviews?.[0]?.mark}
                    imageUrl={item.contentImages[0]?.url}
                    author={getAuthorDisplayNameForContent(item)}
                    isInWatchlist={(item.watchlists?.length ?? 0) > 0}
                    isAuth={isAuth}
                    hasWatchlistControl
                />
            ))}
        </ScrollContainer>
    )
}
