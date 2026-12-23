import { ComponentType } from 'react'

import classNames from 'classnames'
import { ChevronRightIcon } from 'lucide-react'

import Link from 'next/link'

type HeaderMobileMenuLinkProps = {
    label: string
    href: string
    IconComponent?: ComponentType<{ size?: number }>
    isHighlighted?: boolean
    onNavigate: () => void
}

export const HeaderMobileMenuLink = ({
    label,
    href,
    IconComponent = ChevronRightIcon,
    isHighlighted = false,
    onNavigate,
}: HeaderMobileMenuLinkProps) => {
    return (
        <Link
            href={href}
            className={classNames(
                'flex items-center justify-between font-semibold',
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
