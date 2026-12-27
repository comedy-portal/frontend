'use client'

import { contentAPI } from '@/redux/services/content/content.api'

import { LandingContentScroller } from './landing-content-scroller'

type LandingTrendsFeedProps = {
    isAuth: boolean
}

export const LandingTrendsFeed = ({ isAuth }: LandingTrendsFeedProps) => {
    const { data, isSuccess, isError } = contentAPI.useGetTrendsQuery()

    return (
        <LandingContentScroller
            items={data}
            emptyMessage={
                <>
                    В&nbsp;тренде пока пусто.
                    <br />
                    Здесь появятся спешлы, которые сейчас больше всего смотрят на&nbsp;YouTube.
                </>
            }
            isSuccess={isSuccess}
            isError={isError}
            isNumbered
            isAuth={isAuth}
        />
    )
}
