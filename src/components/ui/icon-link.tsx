import Image from 'next/image'

import { ExternalLink } from './external-link'

type IconLinkProps = {
    href: string
    icon: string
    label: string
    rel?: string
}

// A link of a links block: a brand icon and a name, opens in a new tab
export const IconLink = ({ href, icon, label, rel }: IconLinkProps) => {
    return (
        <ExternalLink href={href} rel={rel} className="gap-x-2 text-blue-500 hover:text-blue-700">
            <Image
                src={icon}
                alt=""
                aria-hidden="true"
                width={24}
                height={24}
                className="size-6 shrink-0 object-contain"
            />
            <span>{label}</span>
        </ExternalLink>
    )
}
