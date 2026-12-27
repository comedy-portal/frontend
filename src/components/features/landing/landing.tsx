import Link from 'next/link'

import { RandomPick } from '@/components/features/common/random-pick/random-pick'
import { ContentSortBy } from '@/redux/services/content/content.types'
import { Order } from '@/utils/enums/common'
import { ContentEntity } from '@/utils/types/content'

import { LandingBlock } from './components/landing-block'
import { LandingBlogFeed } from './components/landing-blog-feed'
import { LandingComediansFeed } from './components/landing-comedians-feed'
import { LandingContentFeed } from './components/landing-content-feed'
import { LandingReviewsFeed } from './components/landing-reviews-feed'
import { LandingTopEntryPoint } from './components/landing-top-entry-point'
import { LandingTopWinners } from './components/landing-top-winners'
import { LandingTrendsFeed } from './components/landing-trends-feed'

// The banner is laid out for three cards, with a hidden winner it gives way to the regular one
const TOP_WINNERS_COUNT = 3

type LandingProps = {
    topSpecialYear: number
    topWinners: ContentEntity[]
    topWinnersArticleUrl: string | null
    isAuth: boolean
}

export const Landing = ({ topSpecialYear, topWinners, topWinnersArticleUrl, isAuth }: LandingProps) => {
    return (
        <div>
            <h1 className="sr-only">Лучшие стендапы и популярные шоу с оценками и рецензиями</h1>

            <div className="wrapper py-8 sm:py-16 sm:pt-12" data-nosnippet>
                <div className="flex flex-col gap-y-6 sm:gap-y-12">
                    {topWinners.length === TOP_WINNERS_COUNT ? (
                        <LandingTopWinners
                            year={topSpecialYear}
                            winners={topWinners}
                            articleUrl={topWinnersArticleUrl}
                        />
                    ) : (
                        <LandingTopEntryPoint year={topSpecialYear} />
                    )}

                    <section className="flex flex-col gap-y-6">
                        <h2 className="text-2xl font-semibold">В тренде</h2>
                        <LandingTrendsFeed isAuth={isAuth} />
                    </section>

                    <section className="flex flex-col gap-y-6">
                        <h2 className="text-2xl font-semibold">Что посмотреть сегодня?</h2>
                        <RandomPick
                            params={{ high_rated: true, not_watched: isAuth }}
                            emptyMessage={
                                <>
                                    {isAuth
                                        ? 'Вы уже оценили всё, что понравилось другим зрителям.'
                                        : 'Подходящих выступлений пока нет.'}
                                    <br />
                                    Поищите что-нибудь ещё на&nbsp;
                                    <Link href="/content" className="link">
                                        странице контента
                                    </Link>
                                    .
                                </>
                            }
                        />
                    </section>

                    <LandingBlock title="Последние релизы" moreTitle="Все выступления" url="/content?sort=date_desc">
                        <LandingContentFeed sortBy={ContentSortBy.DATE} order={Order.DESC} isAuth={isAuth} />
                    </LandingBlock>

                    <section className="flex flex-col gap-y-6">
                        <h2 className="text-2xl font-semibold">Свежие рецензии</h2>
                        <LandingReviewsFeed />
                    </section>

                    <LandingBlock
                        title="Смотрите также"
                        moreTitle="Все выступления"
                        url="/content?sort=rating_desc&not_watched=true"
                    >
                        <LandingContentFeed
                            sortBy={ContentSortBy.RATING}
                            order={Order.DESC}
                            isNotWatchedOnly
                            isAuth={isAuth}
                        />
                    </LandingBlock>

                    <LandingBlock
                        title="Недавно добавленное"
                        moreTitle="Все выступления"
                        url="/content?sort=created_at_desc"
                    >
                        <LandingContentFeed sortBy={ContentSortBy.CREATED_AT} order={Order.DESC} isAuth={isAuth} />
                    </LandingBlock>

                    <LandingBlock title="Комики" moreTitle="Все комики" url="/comedians">
                        <LandingComediansFeed isAuth={isAuth} />
                    </LandingBlock>

                    <LandingBlock title="Блог" moreTitle="Все статьи" url="/blog">
                        <LandingBlogFeed />
                    </LandingBlock>
                </div>
            </div>
        </div>
    )
}
