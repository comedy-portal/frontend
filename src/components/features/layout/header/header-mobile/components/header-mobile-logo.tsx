import { MicIcon } from 'lucide-react'

import Link from 'next/link'

import { SITE_NAME } from '@/utils/constants'

type HeaderMobileLogoProps = {
    onNavigate: () => void
}

export const HeaderMobileLogo = ({ onNavigate }: HeaderMobileLogoProps) => {
    return (
        <Link
            href="/"
            className="relative flex h-full items-center gap-x-2 whitespace-nowrap text-white"
            onClick={onNavigate}
        >
            <MicIcon size={28} strokeWidth={2} />
            <div className="text-[20px] leading-none font-extrabold uppercase">{SITE_NAME}</div>
        </Link>
    )
}
