import { ContentType } from '@/utils/enums/common'

export type UserEntity = {
    id: number
    username: string
    metaInfo: Record<string, unknown> | null
    daysSinceRegistration: number
    _count: {
        reviews: number
        watchlists: number
        textReviewsCount: number
        reviewsByType: Partial<Record<ContentType, number>>
        reviewsByMark: Record<number, number>
    }
}

export type CurrentUser = {
    id: number
    username: string
    createdAt: string
    lastEventId: number | null
}
