import { notFound } from 'next/navigation'

import { apiFetch } from '@/services/api-fetch'
import { GetTopContentParams, GetTopContentResponse } from '@/utils/redux/services/content/content.types'
import { ContentEntity } from '@/utils/types/content'

const TOP_CONTENT_REVALIDATE_SECONDS = 300

export const getContentById = (id: number): Promise<ContentEntity> => {
    if (!Number.isInteger(id) || id <= 0) {
        notFound()
    }

    return apiFetch<ContentEntity>(`/content/${id}`)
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
