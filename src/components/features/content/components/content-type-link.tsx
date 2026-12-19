import Link from 'next/link'

import { ContentType } from '@/utils/enums/common'
import { getContentTypeLabel } from '@/utils/helpers/content-types'
import { buildContentTypeUrl } from '@/utils/helpers/urls'

type ContentTypeLinkProps = {
    type: ContentType
}

export const ContentTypeLink = ({ type }: ContentTypeLinkProps) => {
    return (
        <section className="space-y-2">
            <h2 className="font-semibold">Жанр</h2>
            <Link href={buildContentTypeUrl(type)} className="link">
                {getContentTypeLabel(type)}
            </Link>
        </section>
    )
}
