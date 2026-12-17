'use client'

import { RefObject, useRef, useState } from 'react'

import classNames from 'classnames'
import { ChevronDownIcon, ChevronUpIcon } from 'lucide-react'
import { useOnClickOutside } from 'usehooks-ts'

type DropdownItem = {
    label: string
    onClick: () => void
}

type DropdownProps = {
    activeOption: string
    items: DropdownItem[]
    className?: string
}

export const Dropdown = ({ activeOption, items, className }: DropdownProps) => {
    const rootRef = useRef<HTMLDivElement>(null)

    const [isOpen, setIsOpen] = useState(false)

    // TODO: Consider switching to a different package or waiting for a fix
    // Issue: `useOnClickOutside` does not support a `null` ref
    // More details: https://github.com/juliencrn/usehooks-ts/issues/663
    useOnClickOutside(rootRef as RefObject<HTMLDivElement>, () => setIsOpen(false))

    const handleToggleMenu = () => {
        setIsOpen(!isOpen)
    }

    const handleSelectItem = (item: DropdownItem) => {
        item.onClick()
        setIsOpen(false)
    }

    return (
        <div ref={rootRef} className={classNames('relative', className)}>
            <button
                type="button"
                aria-expanded={isOpen}
                className="flex cursor-pointer items-center gap-x-1"
                onClick={handleToggleMenu}
            >
                {activeOption}
                {isOpen ? <ChevronUpIcon size={20} /> : <ChevronDownIcon size={20} />}
            </button>

            {isOpen ? (
                <div className="absolute top-full right-0 z-20 mt-1 w-48 overflow-hidden rounded-lg bg-white shadow-md">
                    {items.map(item => (
                        <button
                            key={`dropdown-item-${item.label}`}
                            type="button"
                            className="flex w-full cursor-pointer items-center gap-2 px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-200 hover:text-gray-950"
                            onClick={() => handleSelectItem(item)}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
            ) : null}
        </div>
    )
}
