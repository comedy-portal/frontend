import { ReactNode } from 'react'

import classNames from 'classnames'
import { ExternalLinkIcon } from 'lucide-react'

import Link from 'next/link'

type ExternalLinkProps = {
    children: ReactNode
    href: string
    rel?: string
    className?: string
}

export const ExternalLink = ({ children, href, rel, className }: ExternalLinkProps) => {
    return (
        <Link
            href={href}
            target="_blank"
            rel={rel}
            className={classNames('inline-flex items-center justify-center gap-x-0.5', className)}
        >
            {children}

            <ExternalLinkIcon size={12} strokeWidth={2.75} />
        </Link>
    )
}
