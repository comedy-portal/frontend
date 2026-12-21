'use client'

import classNames from 'classnames'
import { PlusIcon, TrophyIcon } from 'lucide-react'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { Search } from '@/components/features/common/search/search'
import { SiteLogo } from '@/components/features/common/site-logo'
import { useSettings } from '@/components/providers/settings-provider'
import { CONTENT_SUBMIT_URL } from '@/utils/helpers/urls'
import { useOpenContentSubmit } from '@/utils/hooks/use-open-content-submit'

import { HeaderLogin } from '../components/header-login'
import { HeaderNotificationsBell } from '../components/header-notifications-bell'
import { buildHeaderNav, isHeaderNavItemActive } from '../utils/header-nav'
import { HeaderDesktopUserMenu } from './components/header-desktop-user-menu'

type HeaderDesktopProps = {
    username: string | null
    isAuth: boolean
}

export const HeaderDesktop = ({ username, isAuth }: HeaderDesktopProps) => {
    const handleOpenContentSubmit = useOpenContentSubmit(isAuth)
    const pathname = usePathname()
    const settings = useSettings()

    const isContentSubmitActive = pathname === CONTENT_SUBMIT_URL

    return (
        <div className="flex h-full items-center gap-x-4 xl:gap-x-6">
            <SiteLogo />

            <nav aria-label="Разделы сайта" className="flex items-center gap-x-0.5 xl:gap-x-1">
                {buildHeaderNav(settings.topSpecials.years).map(({ label, href, isHighlighted = false }) => {
                    const isActive = isHeaderNavItemActive(href, pathname)

                    return (
                        <Link
                            key={`header-nav-${href}`}
                            href={href}
                            aria-current={isActive ? 'true' : undefined}
                            className={classNames(
                                'flex h-9 items-center gap-x-1.5 rounded-lg px-2.5 text-sm font-semibold whitespace-nowrap transition-colors xl:px-3',
                                isActive ? 'bg-gray-800' : 'hover:bg-gray-800',
                                getLinkColorClassName(isActive, isHighlighted),
                            )}
                        >
                            {isHighlighted ? <TrophyIcon size={16} aria-hidden /> : null}
                            {label}
                        </Link>
                    )
                })}
            </nav>

            <div className="min-w-0 flex-1">
                <Search hasShortcut />
            </div>

            <div className="flex items-center gap-x-1 xl:gap-x-2">
                <button
                    type="button"
                    title="Предложить контент"
                    aria-label="Предложить контент"
                    aria-current={isContentSubmitActive ? 'page' : undefined}
                    className={classNames(
                        'flex h-9 min-w-9 cursor-pointer items-center justify-center gap-x-1.5 rounded-lg text-sm font-semibold transition-colors xl:px-3',
                        isContentSubmitActive
                            ? 'bg-gray-800 text-white'
                            : 'text-gray-300 hover:bg-gray-800 hover:text-white',
                    )}
                    onClick={handleOpenContentSubmit}
                >
                    <PlusIcon size={20} aria-hidden />
                    <span className="hidden xl:inline">Предложить</span>
                </button>

                {isAuth && username ? (
                    <>
                        <HeaderNotificationsBell />
                        <HeaderDesktopUserMenu username={username} />
                    </>
                ) : (
                    <HeaderLogin />
                )}
            </div>
        </div>
    )
}

const getLinkColorClassName = (isActive: boolean, isHighlighted: boolean): string => {
    if (isHighlighted) {
        return 'text-top'
    }

    return isActive ? 'text-white' : 'text-gray-300 hover:text-white'
}
