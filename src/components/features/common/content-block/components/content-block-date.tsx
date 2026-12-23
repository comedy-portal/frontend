import Link from 'next/link'

import { ContentType } from '@/utils/enums/common'
import { buildContentTypeUrl } from '@/utils/helpers/urls'

type ContentBlockDateProps = {
    type: ContentType
    year: number
    shouldOpenInNewTab?: boolean
}

export const ContentBlockDate = ({ type, year, shouldOpenInNewTab }: ContentBlockDateProps) => {
    return (
        <Link
            href={`${buildContentTypeUrl(type)}?min_year=${year}&max_year=${year}`}
            className="py-0.5 hover:text-gray-950"
            target={shouldOpenInNewTab ? '_blank' : undefined}
        >
            {year}
        </Link>
    )
}
