'use client'

import { RefObject, useRef, useState } from 'react'

import { BookmarkIcon, CircleUserIcon, LogOutIcon, SettingsIcon, StarIcon, UsersIcon } from 'lucide-react'
import { useOnClickOutside } from 'usehooks-ts'

import Link from 'next/link'

import { Search } from '@/components/features/common/search/search'
import { SiteLogo } from '@/components/features/common/site-logo'
import { useSettings } from '@/components/providers/settings-provider'
import { Keys } from '@/utils/enums/common'
import { getCurrentTopSpecialYear } from '@/utils/helpers/top-specials'
import {
    buildTopSpecialUrl,
    buildUserSettingsUrl,
    buildUserSubscriptionsUrl,
    buildUserUrl,
    buildUserWatchlistsUrl,
} from '@/utils/helpers/urls'
import { useKeypress } from '@/utils/hooks/use-keypress'

import { HeaderLogin } from '../components/header-login'
import { HeaderNotificationsBell } from '../components/header-notifications-bell'
import { HeaderSignoutButton } from '../components/header-signout-button'
import { HeaderSubmitContent } from '../components/header-submit-content'

const MENU_LINK_CLASS_NAME =
    'flex cursor-pointer items-center gap-2 px-4 text-sm text-gray-600 hover:text-gray-950 focus:outline-none'

type HeaderDesktopProps = {
    username: string | null
    isAuth: boolean
}

export const HeaderDesktop = ({ username, isAuth }: HeaderDesktopProps) => {
    const menuRef = useRef<HTMLDivElement>(null)
    const settings = useSettings()

    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const topSpecialYear = getCurrentTopSpecialYear(settings.topSpecials.years)

    const handleCloseMenu = () => {
        setIsMenuOpen(false)
    }

    const handleToggleMenu = () => {
        setIsMenuOpen(!isMenuOpen)
    }

    useOnClickOutside(menuRef as RefObject<HTMLDivElement>, handleCloseMenu)
    useKeypress(Keys.ESCAPE, handleCloseMenu)

    return (
        <div className="flex h-full flex-row items-center justify-between">
            <div className="flex h-full items-center justify-center gap-x-4 xl:gap-x-6">
                <SiteLogo />

                <Search hasShortcut />

                <nav className="flex items-center justify-center gap-x-3 text-sm xl:gap-x-4">
                    <Link
                        href={buildTopSpecialUrl(topSpecialYear)}
                        className="rounded bg-[linear-gradient(rgba(70,206,98,.75),rgba(70,206,98,.4)),url('/images/top-entry-point-bg.png')] bg-cover bg-top bg-no-repeat px-2 py-1 font-semibold text-nowrap text-white hover:text-white"
                    >
                        Топ спешлов
                    </Link>
                    <Link href="/content" className="font-semibold text-nowrap text-gray-300 hover:text-white">
                        Контент
                    </Link>
                    <Link href="/comedians" className="font-semibold text-nowrap text-gray-300 hover:text-white">
                        Комики
                    </Link>
                    <Link href="/blog" className="font-semibold text-nowrap text-gray-300 hover:text-white">
                        Блог
                    </Link>
                </nav>
            </div>

            <div className="relative flex items-center justify-center gap-x-3 text-sm xl:gap-x-4">
                <HeaderSubmitContent isAuth={isAuth} />
                {isAuth && username ? (
                    <>
                        <HeaderNotificationsBell />

                        <div ref={menuRef} className="relative">
                            <button
                                type="button"
                                aria-label="Меню профиля"
                                aria-expanded={isMenuOpen}
                                className="flex cursor-pointer text-gray-300 hover:text-white"
                                onClick={handleToggleMenu}
                            >
                                <CircleUserIcon />
                            </button>

                            {isMenuOpen ? (
                                <div className="absolute top-full right-0 z-20 mt-1 flex w-48 flex-col gap-y-5 overflow-hidden rounded-lg border border-gray-100 bg-white py-5 shadow-md">
                                    <Link
                                        href={buildUserUrl(username)}
                                        className={MENU_LINK_CLASS_NAME}
                                        onClick={handleCloseMenu}
                                    >
                                        <StarIcon size={20} />
                                        Оценки
                                    </Link>

                                    <Link
                                        href={buildUserWatchlistsUrl(username)}
                                        className={MENU_LINK_CLASS_NAME}
                                        onClick={handleCloseMenu}
                                    >
                                        <BookmarkIcon size={20} />
                                        Избранное
                                    </Link>

                                    <Link
                                        href={buildUserSubscriptionsUrl(username)}
                                        className={MENU_LINK_CLASS_NAME}
                                        onClick={handleCloseMenu}
                                    >
                                        <UsersIcon size={20} />
                                        Подписки
                                    </Link>

                                    <Link
                                        href={buildUserSettingsUrl(username)}
                                        className={MENU_LINK_CLASS_NAME}
                                        onClick={handleCloseMenu}
                                    >
                                        <SettingsIcon size={20} />
                                        Настройки
                                    </Link>

                                    <hr className="border-gray-100" />

                                    <HeaderSignoutButton className={MENU_LINK_CLASS_NAME} onSignOut={handleCloseMenu}>
                                        <LogOutIcon size={20} />
                                        Выйти
                                    </HeaderSignoutButton>
                                </div>
                            ) : null}
                        </div>
                    </>
                ) : (
                    <HeaderLogin />
                )}
            </div>
        </div>
    )
}
