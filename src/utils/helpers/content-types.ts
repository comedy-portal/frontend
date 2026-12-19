import { contentTypesDict } from '@/utils/dict/content-types'
import { ContentType } from '@/utils/enums/common'

const findContentType = (type: ContentType | string) => {
    return contentTypesDict.find(item => item.type === type.toUpperCase())
}

export const getContentTypeLabel = (type: ContentType | string): string => {
    return findContentType(type)?.label ?? ''
}

export const getContentTypeBackLabel = (type: ContentType | string): string => {
    return findContentType(type)?.toBackLabel ?? 'Назад к контенту'
}
