import Link from 'next/link'

import { ExternalLink } from '@/components/ui/external-link'
import { getSitePath } from '@/utils/helpers/urls'

type FactsSectionPartProps = {
    text: string
    href?: string
}

export const FactsSectionPart = ({ text, href }: FactsSectionPartProps) => {
    if (!href) {
        return text
    }

    const sitePath = getSitePath(href)

    if (sitePath) {
        return (
            <Link href={sitePath} className="link">
                {text}
            </Link>
        )
    }

    return (
        <ExternalLink href={href} rel="noopener noreferrer" className="link">
            {text}
        </ExternalLink>
    )
}
