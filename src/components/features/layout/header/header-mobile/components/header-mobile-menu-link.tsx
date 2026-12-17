import { ComponentType } from 'react'

import classNames from 'classnames'
import { ChevronRightIcon } from 'lucide-react'

import Link from 'next/link'

export type HeaderMobileMenuLinkItem = {
    href: string
    label: string
    IconComponent?: ComponentType<{ size?: number }>
    isHighlighted?: boolean
    // `false` keeps the scroll position, as for the profile link opened from the profile
    shouldScroll?: boolean
}

type HeaderMobileMenuLinkProps = HeaderMobileMenuLinkItem & {
    onNavigate: () => void
}

export const HeaderMobileMenuLink = ({
    href,
    label,
    IconComponent = ChevronRightIcon,
    isHighlighted,
    shouldScroll = true,
    onNavigate,
}: HeaderMobileMenuLinkProps) => {
    return (
        <Link
            href={href}
            scroll={shouldScroll}
            className={classNames(
                'flex items-center justify-between font-bold',
                isHighlighted
                    ? 'rounded bg-[linear-gradient(rgba(70,206,98,.75),rgba(70,206,98,.4)),url("/images/top-entry-point-bg.png")] bg-cover bg-top bg-no-repeat p-2 text-white'
                    : 'px-2',
            )}
            onClick={onNavigate}
        >
            {label}
            <div className={isHighlighted ? 'text-white' : 'text-gray-700'}>
                <IconComponent size={20} />
            </div>
        </Link>
    )
}
