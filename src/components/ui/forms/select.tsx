import { SelectHTMLAttributes } from 'react'

import classNames from 'classnames'
import { ChevronDownIcon } from 'lucide-react'

type SelectOption = {
    value: string
    label: string
}

type SelectProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, 'children'> & {
    options: SelectOption[]
    placeholder?: string
}

// A native select styled as `Input`; the placeholder is an empty option shown until a value is chosen
export const Select = ({ options, placeholder, className, ...selectProps }: SelectProps) => {
    return (
        <div className={classNames('relative', className)}>
            <select
                {...selectProps}
                className={classNames(
                    'h-10 w-full cursor-pointer appearance-none rounded-lg border border-gray-300 bg-white pr-10 pl-4 text-sm hover:border-gray-400 focus:border-gray-400 focus:outline-none disabled:cursor-no-drop disabled:opacity-30',
                    selectProps.value === '' ? 'text-gray-500' : null,
                )}
            >
                {placeholder ? (
                    <option value="" disabled>
                        {placeholder}
                    </option>
                ) : null}
                {options.map(option => (
                    <option key={`select-option-${option.value}`} value={option.value} className="text-gray-950">
                        {option.label}
                    </option>
                ))}
            </select>

            <ChevronDownIcon
                size={16}
                aria-hidden
                className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-gray-500"
            />
        </div>
    )
}
