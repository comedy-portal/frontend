import { PaginatedResponse } from '@/utils/types/common'
import { ContentEntity } from '@/utils/types/content'
import { SearchComedian, SearchGroup, SearchResult } from '@/utils/types/search'

export type SearchParams = {
    query: string
}

export type SearchResponse = SearchResult
export type SearchContentResponse = PaginatedResponse<ContentEntity>
export type SearchComediansResponse = PaginatedResponse<SearchComedian>
export type SearchGroupsResponse = PaginatedResponse<SearchGroup>
