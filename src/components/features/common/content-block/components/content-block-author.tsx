import Link from 'next/link'

import { AuthorLink } from '@/utils/helpers/authors'

type ContentBlockAuthorProps = {
    author: AuthorLink
    shouldOpenInNewTab?: boolean
}

export const ContentBlockAuthor = ({ author, shouldOpenInNewTab }: ContentBlockAuthorProps) => {
    return (
        <Link
            href={author.url}
            className="text-sm text-gray-500 hover:text-gray-950"
            target={shouldOpenInNewTab ? '_blank' : undefined}
        >
            {author.name}
        </Link>
    )
}
