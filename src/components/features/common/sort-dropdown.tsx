'use client'

import { Dropdown } from '@/components/ui/dropdown'

type SortOption<T extends string> = {
    label: string
    value: T
}

type SortDropdownProps<T extends string> = {
    options: SortOption<T>[]
    value: T
    onChange: (value: T) => void
}

export const SortDropdown = <T extends string>({ options, value, onChange }: SortDropdownProps<T>) => {
    const activeOption = options.find(option => option.value === value) ?? options[0]

    return (
        <Dropdown
            activeOption={activeOption.label}
            items={options.map(option => ({ label: option.label, onClick: () => onChange(option.value) }))}
        />
    )
}
