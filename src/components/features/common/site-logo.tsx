import Link from 'next/link'

import { LogoIcon } from '@/components/ui/logo-icon'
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
            <LogoIcon size={iconSize} />
            <div className="text-xl leading-none font-extrabold uppercase">{SITE_NAME}</div>
        </Link>
    )
}
