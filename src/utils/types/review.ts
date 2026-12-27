import { ContentEntity } from '@/utils/types/content'

export type ReviewEntity = {
    id: number
    mark: number
    text: string | null
    content: Pick<ContentEntity, 'id' | 'name' | 'year' | 'type' | 'comedians' | 'group' | 'contentImages'>
    user: {
        id: number
        username: string
        name: string | null
    }
    createdAt: string
    updatedAt: string
}
