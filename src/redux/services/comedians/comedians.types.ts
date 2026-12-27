import { Order } from '@/utils/enums/common'
import { ComedianDetailsEntity, ComedianEntity } from '@/utils/types/comedian'
import { PaginatedResponse } from '@/utils/types/common'

export enum ComedianSortBy {
    CREATED_AT = 'created_at',
}

export type GetComediansParams = {
    sort_by?: ComedianSortBy
    order?: Order
    letter?: string
    born_today?: boolean
    take?: number
}

export type GetComediansResponse = PaginatedResponse<ComedianEntity>
export type GetComedianBySlugResponse = ComedianDetailsEntity
