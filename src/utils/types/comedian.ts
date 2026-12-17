import { ComedianBase, EntityMetaInfo, GroupBase, ImageEntity, OwnDateMark } from '@/utils/types/common'
import { ContentPreview } from '@/utils/types/content'

export type ComedianEntity = ComedianBase & {
    birthDay: string | null
    metaInfo: (EntityMetaInfo & { bio: string | null }) | null
    content: ContentPreview[] | null
    groups: GroupBase[]
    comedianImages: ImageEntity[]
    comedianSubscriptions?: OwnDateMark[]
    createdAt: string
    updatedAt: string
}
