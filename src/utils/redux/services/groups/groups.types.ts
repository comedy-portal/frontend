import { Order } from '@/utils/enums/common'
import { PaginatedResponse } from '@/utils/types/common'
import { GroupEntity } from '@/utils/types/group'

export type GetGroupsParams = {
    sort_by?: 'name'
    order?: Order
    letter?: string
    cursor?: number
}

export type GetGroupsResponse = PaginatedResponse<GroupEntity>
export type GetGroupsBySlugResponse = GroupEntity
