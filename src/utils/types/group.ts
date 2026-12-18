import { ComedianBase, EntityMetaInfo, GroupBase, ImageEntity, OwnDateMark } from '@/utils/types/common'
import { ContentPreview } from '@/utils/types/content'

export type GroupEntity = GroupBase & {
    metaInfo: EntityMetaInfo | null
    content: ContentPreview[]
    comedians: (ComedianBase & { comedianImages: ImageEntity[] })[]
    groupImages: ImageEntity[]
    groupSubscriptions?: OwnDateMark[]
    createdAt: string
    updatedAt: string
}
