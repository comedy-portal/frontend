import Link from 'next/link'

import { buildComedianUrl, buildGroupUrl } from '@/utils/helpers/urls'
import { IComedianBaseData, IGroupBaseData } from '@/utils/types/common'

type ContentAuthorsProps = {
    comedians: IComedianBaseData[]
    group: IGroupBaseData | null
}

export const ContentAuthors = ({ comedians, group }: ContentAuthorsProps) => {
    return (
        <section className="space-y-2">
            <h2 className="font-bold">Авторы</h2>
            {group ? (
                <Link href={buildGroupUrl(group.slug.toLowerCase())} className="link">
                    {group.name}
                </Link>
            ) : null}

            {comedians.map(comedian => (
                <div key={`content-author-${comedian.id}`}>
                    <Link href={buildComedianUrl(comedian.slug.toLowerCase())} className="link">
                        {comedian.name} {comedian.surname}
                        {comedian.isAgent ? '\u00A0*' : null}
                    </Link>
                </div>
            ))}
        </section>
    )
}
