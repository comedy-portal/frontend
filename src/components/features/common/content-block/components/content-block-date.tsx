import Link from 'next/link'

import { ContentType } from '@/utils/enums/common'
import { buildContentTypeUrl } from '@/utils/helpers/urls'

type ContentBlockDateProps = {
    type: ContentType
    year: number
}

export const ContentBlockDate = ({ type, year }: ContentBlockDateProps) => {
    return (
        <Link
            href={`${buildContentTypeUrl(type)}?min_year=${year}&max_year=${year}`}
            className="py-0.5 hover:text-gray-950"
        >
            {year}
        </Link>
    )
}
