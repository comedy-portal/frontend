'use client'

import { FactsSection } from '@/components/features/common/facts-section'
import { Share } from '@/components/features/common/share'
import { AwardsTopSpecial } from '@/components/ui/awards-top-special'
import { BackLink } from '@/components/ui/back-link'
import { DescriptionBlock } from '@/components/ui/description-block'
import { ImageWithFallback } from '@/components/ui/image-with-fallback'
import { LinksBlock } from '@/components/ui/links-block'
import { RatingBar } from '@/components/ui/rating-bar/rating-bar'
import { Skeleton } from '@/components/ui/skeleton'
import { getContentTypeBackLabel } from '@/utils/helpers/content-types'
import { CONTENT_REVIEWS_ANCHOR, buildAbsoluteUrl, buildContentTypeUrl, buildContentUrl } from '@/utils/helpers/urls'
import { contentAPI } from '@/utils/redux/services/content/content.api'
import { ContentEntity } from '@/utils/types/content'

import { ContentAddToWatchList } from './components/content-add-to-watch-list'
import { ContentAuthors } from './components/content-authors'
import { ContentDate } from './components/content-date'
import { ContentDuration } from './components/content-duration'
import { ContentMyRating } from './components/content-my-rating'
import { ContentRelated } from './components/content-related'
import { ContentReviewButton } from './components/content-review-button'
import { ContentReviewsFeed } from './components/content-reviews/content-reviews-feed'
import { ContentTypeLink } from './components/content-type-link'
import { ContentUserDataSkeleton } from './components/content-user-data-skeleton'

type ContentProps = {
    contentId: number
    initialData: ContentEntity
    activeUserId: number | null
    isAuth: boolean
}

export const Content = ({ contentId, initialData, activeUserId, isAuth }: ContentProps) => {
    const { data: queryData } = contentAPI.useGetContentByIdQuery(contentId)

    const content = queryData ?? initialData
    const facts = content.metaInfo?.facts ?? []
    const myReview = content.reviews?.[0]
    const isUserDataLoading = isAuth && !queryData

    return (
        <div className="wrapper space-y-12 pt-12 pb-24">
            <BackLink href={buildContentTypeUrl(content.type)}>{getContentTypeBackLabel(content.type)}</BackLink>

            {/* Phones show the image, the side column and the texts one under another; from `sm` the side column stands on the right */}
            <div className="grid gap-x-12 gap-y-6 sm:grid-cols-[minmax(0,1fr)_--spacing(92)] sm:grid-rows-[auto_1fr] sm:gap-y-12">
                <ImageWithFallback
                    src={content.contentImages[0]?.url ?? ''}
                    alt={content.name}
                    width={800}
                    height={450}
                    preload
                    className="aspect-video w-full rounded-lg object-cover"
                />

                <div className="flex min-w-0 flex-col gap-y-6 sm:col-start-2 sm:row-span-2 sm:row-start-1">
                    <h1 className="text-4xl font-semibold">{content.name}</h1>

                    <RatingBar value={content.rating?.avgRating ?? 0} caption="Общий рейтинг" />

                    {isUserDataLoading ? (
                        <Skeleton className="flex flex-col gap-y-6">
                            <ContentUserDataSkeleton />
                        </Skeleton>
                    ) : (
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

                    {isUserDataLoading ? (
                        <Skeleton className="h-12 rounded-lg bg-gray-200" />
                    ) : (
                        <ContentAddToWatchList
                            contentId={content.id}
                            isAuth={isAuth}
                            isInWatchlist={(content.watchlists?.length ?? 0) > 0}
                        />
                    )}
                </div>

                <div className="mt-6 flex min-w-0 flex-col gap-y-12 sm:col-start-1 sm:row-start-2 sm:mt-0">
                    {content.metaInfo?.description ? (
                        <section className="space-y-6">
                            <h2 className="text-2xl font-semibold">Описание</h2>
                            <DescriptionBlock text={content.metaInfo.description} limit={1000} />
                        </section>
                    ) : null}

                    <FactsSection facts={facts} />

                    {/* The offset is on the anchor, as a page-wide scroll padding also covers the search in the sticky header
                        and makes the browser scroll the page on every keystroke there */}
                    <section id={CONTENT_REVIEWS_ANCHOR} className="relative scroll-mt-36.5 space-y-6">
                        <h2 className="text-2xl font-semibold">Рецензии</h2>
                        <ContentReviewsFeed
                            contentId={content.id}
                            activeUserId={activeUserId}
                            myReview={myReview}
                            isAuth={isAuth}
                        />
                    </section>
                </div>
            </div>

            <ContentRelated content={content} isAuth={isAuth} />
        </div>
    )
}
