import { notFound } from 'next/navigation'

import { apiFetch } from '@/services/api-fetch'
import { GetTopContentParams, GetTopContentResponse } from '@/utils/redux/services/content/content.types'
import { ContentDetailsEntity, ContentEntity } from '@/utils/types/content'

const TOP_CONTENT_REVALIDATE_SECONDS = 300

export const getContentById = (id: number): Promise<ContentDetailsEntity> => {
    if (!Number.isInteger(id) || id <= 0) {
        notFound()
    }

    return apiFetch<ContentDetailsEntity>(`/content/${id}`)
}

export const getTopContent = ({ type, year, take }: GetTopContentParams): Promise<GetTopContentResponse> => {
    const params = new URLSearchParams({ type, take: String(take) })

    if (year) {
        params.set('year', String(year))
    }

    return apiFetch<GetTopContentResponse>(`/content/top?${params.toString()}`, {
        revalidate: TOP_CONTENT_REVALIDATE_SECONDS,
    })
}

// The awarded specials of a finished top by place, empty until the awards are given
export const getTopWinners = (year: number): Promise<ContentEntity[]> => {
    return apiFetch<ContentEntity[]>(`/content/top/winners?year=${year}`, {
        revalidate: TOP_CONTENT_REVALIDATE_SECONDS,
    })
}
