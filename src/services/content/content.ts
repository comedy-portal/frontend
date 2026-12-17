import { notFound } from 'next/navigation'

import { GetTopContentParams, GetTopContentResponse } from '@/utils/redux/services/content/content.types'
import { IContent } from '@/utils/types/content'

import { apiFetch } from '../api-fetch'

const TOP_CONTENT_REVALIDATE_SECONDS = 300

export const getContentById = (id: number): Promise<IContent> => {
    if (!Number.isInteger(id) || id <= 0) {
        notFound()
    }

    return apiFetch<IContent>(`/content/${id}`)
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
