import { ReactNode } from 'react'

import { CircleArrowLeftIcon } from 'lucide-react'

import Link from 'next/link'

type BackLinkProps = {
    children: ReactNode
    href: string
}

export const BackLink = ({ children, href }: BackLinkProps) => {
    return (
        <Link href={href} className="inline-flex items-center gap-x-2 hover:text-gray-950" data-nosnippet>
            <CircleArrowLeftIcon size={24} />
            {children}
        </Link>
    )
}
