import { ContentType, SocialApp } from '@/utils/enums/common'

// Usernames in the social networks, without "@"
export type SocialLinks = Partial<Record<SocialApp, string>>

export type UserEntity = {
    id: number
    username: string
    metaInfo: Record<string, unknown> | null
    about: string | null
    social: SocialLinks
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
    metaInfo: Record<string, unknown> | null
    about: string | null
    social: SocialLinks
    isNewsletterSubscribed: boolean
    createdAt: string
    lastEventId: number | null
}
