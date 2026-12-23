import { FocusEvent, RefObject, useRef, useState } from 'react'

import classNames from 'classnames'
import { ChevronDownIcon, ChevronUpIcon, EllipsisIcon, LucideIcon } from 'lucide-react'
import { useOnClickOutside } from 'usehooks-ts'

import { Keys } from '@/utils/enums/common'
import { useKeypress } from '@/utils/hooks/use-keypress'

type DropdownItem = {
    label: string
    IconComponent?: LucideIcon
    onClick: () => void
}

type DropdownProps = {
    label: string
    items: DropdownItem[]
    // `icon` shows three dots, the label is only for screen readers
    variant?: 'text' | 'icon'
}

export const Dropdown = ({ label, items, variant = 'text' }: DropdownProps) => {
    const rootRef = useRef<HTMLDivElement>(null)

    const [isOpen, setIsOpen] = useState(false)

    const isIcon = variant === 'icon'
    const ChevronComponent = isOpen ? ChevronUpIcon : ChevronDownIcon

    const handleCloseMenu = () => {
        setIsOpen(false)
    }

    // TODO: Consider switching to a different package or waiting for a fix
    // Issue: `useOnClickOutside` does not support a `null` ref
    // More details: https://github.com/juliencrn/usehooks-ts/issues/663
    useOnClickOutside(rootRef as RefObject<HTMLDivElement>, handleCloseMenu)
    useKeypress(Keys.ESCAPE, handleCloseMenu)

    const handleToggleMenu = () => {
        setIsOpen(!isOpen)
    }

    const handleSelectItem = (item: DropdownItem) => {
        item.onClick()
        handleCloseMenu()
    }

    // Tab out of the menu closes it. Safari does not focus clicked buttons and reports no next target
    const handleCloseMenuOnLeave = (event: FocusEvent<HTMLDivElement>) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
            handleCloseMenu()
        }
    }

    return (
        <div ref={rootRef} className="relative" onBlur={handleCloseMenuOnLeave}>
            <button
                type="button"
                aria-label={isIcon ? label : undefined}
                aria-expanded={isOpen}
                className={classNames(
                    'touch-area relative flex cursor-pointer items-center gap-x-1',
                    isIcon ? 'text-gray-500 hover:text-gray-950' : null,
                )}
                onClick={handleToggleMenu}
            >
                {isIcon ? (
                    <EllipsisIcon size={20} aria-hidden />
                ) : (
                    <>
                        {label}
                        <ChevronComponent size={20} aria-hidden />
                    </>
                )}
            </button>

            {isOpen ? (
                <div className="absolute top-full right-0 z-20 mt-1 w-48 overflow-hidden rounded-lg bg-white shadow-md ring-1 ring-gray-200">
                    {items.map(item => (
                        <button
                            key={`dropdown-item-${item.label}`}
                            type="button"
                            className="flex w-full cursor-pointer items-center gap-2 px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-200 hover:text-gray-950"
                            onClick={() => handleSelectItem(item)}
                        >
                            {item.IconComponent ? <item.IconComponent size={16} aria-hidden /> : null}
                            {item.label}
                        </button>
                    ))}
                </div>
            ) : null}
        </div>
    )
}
