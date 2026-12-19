'use client'

import { contentAPI } from '@/utils/redux/services/content/content.api'

import { LandingContentScroller } from './landing-content-scroller'

type LandingTrendsFeedProps = {
    isAuth: boolean
}

export const LandingTrendsFeed = ({ isAuth }: LandingTrendsFeedProps) => {
    const { data, isSuccess, isError } = contentAPI.useGetTrendsQuery()

    return <LandingContentScroller items={data} isSuccess={isSuccess} isError={isError} isNumbered isAuth={isAuth} />
}
