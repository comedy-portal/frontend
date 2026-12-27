import { Fragment } from 'react'

import Link from 'next/link'

import { AuthorLink } from '@/utils/helpers/authors'

type NotificationsFeedItemAuthorsProps = {
    authors: AuthorLink[]
}

// Long lists of authors wrap and are not cut: a name must keep the foreign agent mark after it
export const NotificationsFeedItemAuthors = ({ authors }: NotificationsFeedItemAuthorsProps) => {
    return (
        <div className="max-w-full text-sm wrap-break-word text-gray-700">
            {authors.map((author, index) => (
                <Fragment key={`notifications-feed-item-author-${author.url}`}>
                    {index > 0 ? ', ' : null}
                    <Link href={author.url} className="hover:text-gray-950">
                        {author.name}
                    </Link>
                </Fragment>
            ))}
        </div>
    )
}
