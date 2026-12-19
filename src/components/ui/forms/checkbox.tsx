import { InputHTMLAttributes } from 'react'

import classNames from 'classnames'
import { CheckIcon } from 'lucide-react'

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
    label: string
}

// A native checkbox drawn as the other form fields: the border of `Input`, the color of the primary `Button`
export const Checkbox = ({ label, className, ...inputProps }: CheckboxProps) => {
    return (
        <label
            className={classNames(
                'inline-flex cursor-pointer items-center gap-x-3 text-sm has-disabled:cursor-no-drop has-disabled:opacity-30',
                className,
            )}
        >
            <span className="relative flex size-5 shrink-0">
                <input
                    {...inputProps}
                    type="checkbox"
                    className="peer size-5 cursor-pointer appearance-none rounded-md border border-gray-300 bg-white transition-colors checked:border-gray-700 checked:bg-gray-700 hover:border-gray-400 checked:hover:border-gray-950 checked:hover:bg-gray-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 focus-visible:ring-offset-1 disabled:cursor-no-drop"
                />
                <CheckIcon
                    size={14}
                    strokeWidth={3}
                    aria-hidden
                    className="pointer-events-none absolute top-1/2 left-1/2 hidden -translate-1/2 text-white peer-checked:block"
                />
            </span>
            {label}
        </label>
    )
}
