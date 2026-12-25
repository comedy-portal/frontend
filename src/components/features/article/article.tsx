import { ReactNode } from 'react'

import { CalendarIcon } from 'lucide-react'

import { Share } from '@/components/features/common/share'
import { BackLink } from '@/components/ui/back-link'
import { formatDate } from '@/utils/helpers/dates'
import { buildAbsoluteUrl, buildArticleUrl } from '@/utils/helpers/urls'

type ArticleProps = {
    slug: string
    date: string
    title: string
    content: ReactNode
}

export const Article = ({ slug, date, title, content }: ArticleProps) => {
    const plainTitle = title.replace(/&nbsp;/g, '\u00A0')

    return (
        <article className="wrapper space-y-12 pt-12 pb-24">
            <div className="flex items-center justify-between gap-x-4">
                <BackLink href="/blog">Все статьи</BackLink>
                <Share title={plainTitle} url={buildAbsoluteUrl(buildArticleUrl(slug))} />
            </div>

            <div className="space-y-8 lg:w-2/3">
                <header className="space-y-8">
                    <h1 className="text-4xl font-semibold" dangerouslySetInnerHTML={{ __html: title }} />
                    <div className="flex items-center gap-x-2 text-sm text-gray-500">
                        <CalendarIcon size={16} />
                        <time dateTime={date}>{formatDate(date)}</time>
                    </div>
                </header>

                <section className="space-y-8">{content}</section>
            </div>
        </article>
    )
}
