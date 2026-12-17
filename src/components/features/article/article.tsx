import { ReactNode } from 'react'

import { CalendarIcon, CircleArrowLeftIcon } from 'lucide-react'

import Link from 'next/link'

import { Share } from '@/components/features/common/share'
import { formatDate } from '@/utils/helpers/dates'
import { buildAbsoluteUrl } from '@/utils/helpers/urls'

type ArticleProps = {
    slug: string
    date: string
    title: string
    content: ReactNode
}

export const Article = ({ slug, date, title, content }: ArticleProps) => {
    // Titles are written with HTML entities for typography
    const plainTitle = title.replace(/&nbsp;/g, '\u00A0')

    return (
        <article className="wrapper space-y-12 pt-12 pb-24">
            <Link href="/blog" className="inline-flex items-center gap-x-2 hover:text-black">
                <CircleArrowLeftIcon size={24} className="text-inherit" />
                Все статьи
            </Link>

            <div className="space-y-8 lg:w-2/3">
                <header className="space-y-8">
                    <h1 className="text-4xl font-bold" dangerouslySetInnerHTML={{ __html: title }} />
                    <div className="flex items-center gap-x-2 text-sm text-gray-500">
                        <CalendarIcon size={16} />
                        <time dateTime={date}>{formatDate(date)}</time>
                    </div>
                    <Share title={plainTitle} url={buildAbsoluteUrl(`/blog/${slug}`)} />
                </header>

                <section className="space-y-8">{content}</section>
            </div>
        </article>
    )
}
