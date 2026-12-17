import { Platform } from '@/utils/enums/common'

export type PaginatedResponse<T> = {
    total: number
    items: T[]
}

export type ImageEntity = {
    id: number
    url: string
    copyright: string
    isCover: boolean
}

export type PlatformLink = {
    platform: Platform
    identifier: string
}

export type EntityMetaInfo = {
    description: string | null
    facts: string[]
    links: PlatformLink[]
}

export type RatingSummary = {
    avgRating: number
    reviewsCount: number
}

export type ComedianBase = {
    id: number
    name: string
    surname: string
    slug: string
    isAgent: boolean
}

export type GroupBase = {
    id: number
    name: string
    slug: string
}

// The signed-in user's own data: an array of one item, or empty
export type OwnReview = {
    id: number
    mark: number
    text?: string
    createdAt: Date
}

export type OwnDateMark = {
    createdAt: Date
}
