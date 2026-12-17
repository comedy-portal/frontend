'use client'

import { CircleArrowLeftIcon } from 'lucide-react'

import Link from 'next/link'

import { FactsList } from '@/components/features/common/facts-list'
import { Share } from '@/components/features/common/share'
import { AwardsTopSpecial } from '@/components/ui/awards/awards-top-special'
import { DescriptionBlock } from '@/components/ui/description-block'
import { ImageWithFallback } from '@/components/ui/image-with-fallback'
import { LinksBlock } from '@/components/ui/links-block'
import { RatingBar } from '@/components/ui/rating-bar/rating-bar'
import { getContentTypeBackLabel } from '@/utils/helpers/content-types'
import { buildAbsoluteUrl, buildContentTypeUrl, buildContentUrl } from '@/utils/helpers/urls'
import { contentAPI } from '@/utils/redux/services/content/content.api'
import { IContent } from '@/utils/types/content'

import { ContentAddToWatchList } from './components/content-add-to-watch-list'
import { ContentAuthors } from './components/content-authors'
import { ContentDate } from './components/content-date'
import { ContentDuration } from './components/content-duration'
import { ContentMyRating } from './components/content-my-rating'
import { ContentReviewButton } from './components/content-review-button'
import { ContentReviewsFeed } from './components/content-reviews/content-reviews-feed'
import { ContentTypeLink } from './components/content-type-link'

type ContentProps = {
    contentId: number
    initialData: IContent
    activeUserId: number | null
    isAuth: boolean
}

export const Content = ({ contentId, initialData, activeUserId, isAuth }: ContentProps) => {
    // The server data renders the page right away; the query adds the user's own review and watchlist state
    const { data: queryData } = contentAPI.useGetContentByIdQuery(contentId)

    const content = queryData ?? initialData
    const facts = content.metaInfo?.facts ?? []
    const myReview = content.reviews?.[0]
    const isUserDataLoading = isAuth && !queryData

    return (
        <div className="wrapper space-y-12 pt-12 pb-24">
            <Link
                href={buildContentTypeUrl(content.type)}
                className="inline-flex items-center gap-x-2 hover:text-black"
                data-nosnippet
            >
                <CircleArrowLeftIcon size={24} className="text-inherit" />
                {getContentTypeBackLabel(content.type)}
            </Link>

            <div className="flex flex-col-reverse gap-12 sm:flex-row">
                <div className="flex flex-1 flex-col gap-y-12">
                    <ImageWithFallback
                        src={content.contentImages[0]?.url ?? ''}
                        alt={content.name}
                        width={800}
                        height={450}
                        preload
                        className="aspect-video w-full rounded-lg object-cover"
                    />

                    {content.metaInfo?.description ? (
                        <section className="space-y-6">
                            <h2 className="text-2xl font-bold">Описание</h2>
                            <DescriptionBlock text={content.metaInfo.description} limit={1000} />
                        </section>
                    ) : null}

                    {facts.length > 0 ? (
                        <section className="space-y-6">
                            <h2 className="text-2xl font-bold">Факты</h2>
                            <FactsList facts={facts} />
                        </section>
                    ) : null}

                    <section className="relative space-y-6">
                        <h2 className="text-2xl font-bold">Рецензии</h2>
                        <ContentReviewsFeed contentId={content.id} activeUserId={activeUserId} isAuth={isAuth} />
                    </section>
                </div>

                <div className="flex shrink-0 flex-col gap-y-6 sm:w-92">
                    <h1 className="text-4xl font-bold">{content.name}</h1>

                    <RatingBar
                        value={content.rating.avgRating}
                        reviewsCount={content.rating.reviewsCount}
                        caption="Общий рейтинг"
                    />

                    {isUserDataLoading ? null : (
                        <>
                            <ContentMyRating contentId={content.id} review={myReview} isAuth={isAuth} />
                            <ContentReviewButton contentId={content.id} review={myReview} isAuth={isAuth} />
                        </>
                    )}

                    <Share
                        title={content.name}
                        text={content.metaInfo?.description}
                        url={buildAbsoluteUrl(buildContentUrl(content.type, content.id))}
                    />

                    {content.awards.length > 0 ? <AwardsTopSpecial name={content.awards[0].name} /> : null}

                    <ContentAuthors comedians={content.comedians} group={content.group} />
                    <ContentTypeLink type={content.type} />
                    <ContentDate month={content.month} year={content.year} />
                    {content.duration ? <ContentDuration duration={content.duration} /> : null}

                    <LinksBlock caption="Где посмотреть" links={content.metaInfo?.links ?? []} />

                    {isUserDataLoading ? null : (
                        <ContentAddToWatchList
                            contentId={content.id}
                            isAuth={isAuth}
                            isInWatchlist={(content.watchlists?.length ?? 0) > 0}
                        />
                    )}
                </div>
            </div>
        </div>
    )
}
