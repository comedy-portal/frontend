import { FocusEvent, RefObject, useRef, useState } from 'react'

import classNames from 'classnames'
import { CircleUserIcon, LogOutIcon } from 'lucide-react'
import { useOnClickOutside } from 'usehooks-ts'

import Link from 'next/link'

import { Keys } from '@/utils/enums/common'
import { getUserDisplayName } from '@/utils/helpers/users'
import { useKeypress } from '@/utils/hooks/use-keypress'

import { HeaderSignoutButton } from '../../components/header-signout-button'
import { buildHeaderUserNav } from '../../utils/header-nav'

const ITEM_CLASS_NAME =
    'flex w-full cursor-pointer items-center gap-x-3 rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-950'

type HeaderDesktopUserMenuProps = {
    username: string
    name: string | null
}

export const HeaderDesktopUserMenu = ({ username, name }: HeaderDesktopUserMenuProps) => {
    const rootRef = useRef<HTMLDivElement>(null)

    const [isOpen, setIsOpen] = useState(false)

    const handleCloseMenu = () => {
        setIsOpen(false)
    }

    const handleToggleMenu = () => {
        setIsOpen(!isOpen)
    }

    // Tab out of the menu closes it. Safari does not focus clicked links and reports no next target, that click must pass
    const handleCloseMenuOnLeave = (event: FocusEvent<HTMLDivElement>) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
            handleCloseMenu()
        }
    }

    useOnClickOutside(rootRef as RefObject<HTMLDivElement>, handleCloseMenu)
    useKeypress(Keys.ESCAPE, handleCloseMenu)

    return (
        <div ref={rootRef} className="relative -mr-1.5" onBlur={handleCloseMenuOnLeave}>
            <button
                type="button"
                aria-label="Меню профиля"
                aria-expanded={isOpen}
                className={classNames(
                    'flex size-9 cursor-pointer items-center justify-center rounded-lg text-gray-300 transition-colors hover:text-white',
                    isOpen ? 'text-white' : null,
                )}
                onClick={handleToggleMenu}
            >
                <CircleUserIcon />
            </button>

            {isOpen ? (
                <div className="absolute top-full right-1.5 z-20 mt-2 w-56 rounded-lg bg-white p-1 shadow-lg">
                    <div className="px-3 py-2 text-sm">
                        <div className="truncate font-semibold">{getUserDisplayName({ name, username })}</div>
                        {name ? <div className="truncate text-gray-500">@{username}</div> : null}
                    </div>

                    <hr className="mx-3 my-1 border-gray-100" />

                    <nav aria-label="Профиль">
                        {buildHeaderUserNav(username).map(({ label, href, IconComponent }) => (
                            <Link
                                key={`header-user-nav-${href}`}
                                href={href}
                                className={ITEM_CLASS_NAME}
                                onClick={handleCloseMenu}
                            >
                                <IconComponent size={18} className="text-gray-500" aria-hidden />
                                {label}
                            </Link>
                        ))}
                    </nav>

                    <hr className="mx-3 my-1 border-gray-100" />

                    <HeaderSignoutButton className={ITEM_CLASS_NAME} onClose={handleCloseMenu}>
                        <LogOutIcon size={18} className="text-gray-500" aria-hidden />
                        Выйти
                    </HeaderSignoutButton>
                </div>
            ) : null}
        </div>
    )
}
