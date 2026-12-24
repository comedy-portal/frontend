import { ContentType, Order } from '@/utils/enums/common'
import { PaginatedResponse } from '@/utils/types/common'
import { ContentDetailsEntity, ContentEntity } from '@/utils/types/content'

export enum ContentSortBy {
    CREATED_AT = 'created_at',
    DATE = 'date',
    NAME = 'name',
    RATING = 'rating',
}

export enum GetTopContentTake {
    FIFTY = 50,
    ONE_HUNDRED = 100,
    TWO_HUNDRED_FIFTY = 250,
}

export type GetContentManyParams = {
    sort_by?: ContentSortBy
    order?: Order
    type?: ContentType
    min_rating?: number
    max_rating?: number
    min_year?: number
    max_year?: number
    take?: number
    not_watched?: boolean
}

export type GetRandomContentParams = Pick<
    GetContentManyParams,
    'type' | 'min_rating' | 'max_rating' | 'min_year' | 'max_year' | 'not_watched'
> & {
    types?: ContentType[]
    watchlist_username?: string
    high_rated?: boolean
    exclude_id?: number
}

export type GetTopContentParams = {
    type: ContentType
    year?: number
    take: GetTopContentTake
}

export type GetContentManyResponse = PaginatedResponse<ContentEntity>
export type GetRandomContentResponse = ContentEntity
export type GetTrendsContentResponse = ContentEntity[]
export type GetRelatedContentResponse = ContentEntity[]
export type GetTopContentResponse = PaginatedResponse<ContentEntity> & { watchedCount: number }
export type GetContentByIdResponse = ContentDetailsEntity
