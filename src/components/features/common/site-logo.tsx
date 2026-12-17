import { MicIcon } from 'lucide-react'

import Link from 'next/link'

import { SITE_NAME } from '@/utils/constants'

type SiteLogoProps = {
    iconSize?: number
    onNavigate?: () => void
}

export const SiteLogo = ({ iconSize = 32, onNavigate }: SiteLogoProps) => {
    return (
        <Link
            href="/"
            className="relative flex h-full items-center gap-x-2 whitespace-nowrap text-white"
            onClick={onNavigate}
        >
            <MicIcon size={iconSize} strokeWidth={2} />
            <div className="text-xl leading-none font-extrabold uppercase">{SITE_NAME}</div>
        </Link>
    )
}
