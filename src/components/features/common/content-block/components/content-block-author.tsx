import Link from 'next/link'

import { AuthorLink } from '@/utils/helpers/authors'

type ContentBlockAuthorProps = {
    author: AuthorLink
}

export const ContentBlockAuthor = ({ author }: ContentBlockAuthorProps) => {
    return (
        <Link href={author.url} className="text-sm text-gray-500 hover:text-gray-950">
            {author.name}
        </Link>
    )
}
