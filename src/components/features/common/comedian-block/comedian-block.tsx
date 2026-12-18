import Link from 'next/link'

import { ImageWithFallback } from '@/components/ui/image-with-fallback'
import { assetsUrlBuilder } from '@/utils/helpers/assets-url-builder'
import { buildComedianUrl, buildGroupUrl } from '@/utils/helpers/urls'

type ComedianBlockProps = {
    slug: string
    name: string
    surname?: string
    type: 'comedians' | 'groups'
    isAgent?: boolean
}

export const ComedianBlock = ({ slug, name, surname, type, isAgent }: ComedianBlockProps) => {
    const href = type === 'groups' ? buildGroupUrl(slug) : buildComedianUrl(slug)
    const fullName = surname ? `${name} ${surname}` : name

    return (
        <Link href={href} className="flex flex-col gap-y-2" target="_blank">
            <ImageWithFallback
                src={assetsUrlBuilder(type, `${slug}.jpg`)}
                alt={fullName}
                width={100}
                height={100}
                className="aspect-square w-full rounded-lg"
            />

            <div className="font-semibold">
                {fullName}
                {isAgent ? '\u00A0*' : null}
            </div>
        </Link>
    )
}
