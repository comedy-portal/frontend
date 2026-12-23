'use client'

import { useState } from 'react'

import { MenuIcon, XIcon } from 'lucide-react'

import { Search } from '@/components/features/common/search/search'
import { SiteLogo } from '@/components/features/common/site-logo'
import { Skeleton } from '@/components/ui/skeleton'

import { HeaderNotificationsBell } from '../components/header-notifications-bell'
import { HeaderMobileMenu } from './components/header-mobile-menu'

type HeaderMobileProps = {
    username: string | null
    isAuth: boolean
    isUserLoading: boolean
}

export const HeaderMobile = ({ username, isAuth, isUserLoading }: HeaderMobileProps) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const handleOpenMenu = () => {
        setIsMenuOpen(true)
    }

    const handleCloseMenu = () => {
        setIsMenuOpen(false)
    }

    return (
        <div className="flex h-full items-center justify-between gap-x-6">
            <SiteLogo iconSize={28} onNavigate={handleCloseMenu} />

            {/* Tablets have room for the search in the header, phones have it in the menu */}
            <div className="hidden min-w-0 flex-1 sm:block">
                <Search onSelect={handleCloseMenu} />
            </div>

            <div className="flex items-center gap-x-4">
                {isAuth && username ? <HeaderNotificationsBell onNavigate={handleCloseMenu} /> : null}
                {isUserLoading ? <Skeleton className="size-6 rounded-full bg-gray-800" /> : null}

                <button
                    type="button"
                    aria-label={isMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
                    aria-expanded={isMenuOpen}
                    className="touch-area relative cursor-pointer text-gray-300"
                    onClick={isMenuOpen ? handleCloseMenu : handleOpenMenu}
                >
                    {isMenuOpen ? <XIcon /> : <MenuIcon />}
                </button>

                {isMenuOpen ? (
                    <HeaderMobileMenu
                        username={username}
                        isAuth={isAuth}
                        isUserLoading={isUserLoading}
                        onClose={handleCloseMenu}
                    />
                ) : null}
            </div>
        </div>
    )
}
