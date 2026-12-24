import { Platform } from '@/utils/enums/common'

export type PaginatedResponse<T> = {
    total: number
    items: T[]
}

// The body of every error response of the backend
export type ApiErrorResponse = {
    statusCode: number
    message: string
    // The failed checks of a request that did not pass validation (`message` is `VALIDATION_ERROR`)
    errors?: string[]
}

export type ImageEntity = {
    id: number
    url: string
    copyright: string | null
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
}

// The number of ratings is only for the structured data of a content page, the site does not show it
export type RatingDetails = RatingSummary & {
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
    text?: string | null
    createdAt: string
}

export type OwnDateMark = {
    createdAt: string
}
