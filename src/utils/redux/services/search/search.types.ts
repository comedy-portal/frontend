import { ComedianBase, GroupBase, PaginatedResponse } from '@/utils/types/common'
import { ContentEntity } from '@/utils/types/content'
import { SearchResult } from '@/utils/types/search'

export type SearchParams = {
    query: string
}

export type SearchResponse = SearchResult
export type SearchContentResponse = PaginatedResponse<ContentEntity>
export type SearchComediansResponse = PaginatedResponse<ComedianBase>
export type SearchGroupsResponse = PaginatedResponse<GroupBase>
