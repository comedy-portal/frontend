import Link from 'next/link'

import { buildComedianUrl, buildGroupUrl } from '@/utils/helpers/urls'
import { NotificationSource } from '@/utils/types/notifications'

type NotificationsFeedItemAuthorProps = {
    entity: NotificationSource
}

export const NotificationsFeedItemAuthor = ({ entity }: NotificationsFeedItemAuthorProps) => {
    // A long name is cut before the foreign agent mark, which always stays visible
    const name = (
        <>
            <span className="line-clamp-1 break-all">{entity.name}</span>
            {entity.isAgent ? <span className="shrink-0">&nbsp;*</span> : null}
        </>
    )

    // Venues have no pages on the site yet
    if (entity.type === 'venue') {
        return <div className="flex max-w-full text-sm text-gray-700">{name}</div>
    }

    return (
        <Link
            href={entity.type === 'group' ? buildGroupUrl(entity.slug) : buildComedianUrl(entity.slug)}
            className="flex max-w-full text-sm text-gray-700 hover:text-gray-950"
        >
            {name}
        </Link>
    )
}
