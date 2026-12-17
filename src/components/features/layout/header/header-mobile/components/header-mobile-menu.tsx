'use client'

import { BookmarkIcon, CircleUserIcon, LogOutIcon, SettingsIcon, StarIcon, UsersIcon } from 'lucide-react'
import { useScrollLock } from 'usehooks-ts'

import { Search } from '@/components/features/common/search/search'
import { CURRENT_TOP_SPECIAL_YEAR } from '@/utils/constants'
import { buildTopSpecialUrl, buildUserUrl } from '@/utils/helpers/urls'

import { HeaderLogin } from '../../components/header-login'
import { HeaderSignoutButton } from '../../components/header-signout-button'
import { HeaderSubmitContent } from '../../components/header-submit-content'
import { HeaderMobileMenuLink, HeaderMobileMenuLinkItem } from './header-mobile-menu-link'

const MAIN_NAV: HeaderMobileMenuLinkItem[] = [
    { href: buildTopSpecialUrl(CURRENT_TOP_SPECIAL_YEAR), label: 'Топ спешлов', isHighlighted: true },
    { href: '/content', label: 'Контент' },
    { href: '/comedians', label: 'Комики' },
    { href: '/blog', label: 'Блог' },
]

type HeaderMobileMenuProps = {
    username: string | null
    isAuth: boolean
    onClose: () => void
}

export const HeaderMobileMenu = ({ username, isAuth, onClose }: HeaderMobileMenuProps) => {
    useScrollLock()

    const userNav: HeaderMobileMenuLinkItem[] = username
        ? [
              { href: buildUserUrl(username), label: username, IconComponent: CircleUserIcon, shouldScroll: false },
              { href: buildUserUrl(username), label: 'Оценки и рецензии', IconComponent: StarIcon },
              { href: `${buildUserUrl(username)}/watchlists`, label: 'Избранное', IconComponent: BookmarkIcon },
              { href: '/me/subscriptions', label: 'Подписки', IconComponent: UsersIcon },
              { href: '/me/settings', label: 'Настройки', IconComponent: SettingsIcon },
          ]
        : []

    return (
        <div className="wrapper absolute top-full right-0 left-0 flex h-screen flex-col gap-y-6 bg-gray-950 py-3">
            <Search onSelect={onClose} />

            <nav className="flex flex-col gap-y-4 text-sm text-gray-300">
                {MAIN_NAV.map(item => (
                    <HeaderMobileMenuLink key={`header-mobile-main-nav-${item.href}`} {...item} onNavigate={onClose} />
                ))}
            </nav>

            <hr className="border-gray-700" />

            <nav className="flex flex-col gap-y-4 text-sm text-gray-300">
                {isAuth && username ? (
                    userNav.map(item => (
                        <HeaderMobileMenuLink
                            key={`header-mobile-user-nav-${item.label}`}
                            {...item}
                            onNavigate={onClose}
                        />
                    ))
                ) : (
                    <div className="flex flex-col gap-y-6">
                        <HeaderSubmitContent isAuth={isAuth} onNavigate={onClose} />
                        <HeaderLogin onOpen={onClose} />
                    </div>
                )}
            </nav>

            {isAuth ? (
                <>
                    <hr className="border-gray-700" />
                    <div className="flex flex-col gap-y-4 text-sm text-gray-300">
                        <HeaderSubmitContent isAuth={isAuth} onNavigate={onClose} />
                        <HeaderSignoutButton
                            className="flex items-center justify-between px-2 font-bold"
                            onSignOut={onClose}
                        >
                            Выйти
                            <span className="text-gray-700">
                                <LogOutIcon size={20} />
                            </span>
                        </HeaderSignoutButton>
                    </div>
                </>
            ) : null}
        </div>
    )
}
