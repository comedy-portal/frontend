import classNames from 'classnames'

type SwitcherProps = {
    label: string
    isChecked: boolean
    onChange: () => void
}

export const Switcher = ({ label, isChecked, onChange }: SwitcherProps) => {
    return (
        <button
            type="button"
            role="switch"
            aria-checked={isChecked}
            aria-label={label}
            className={classNames(
                'relative h-5 w-7 flex-none cursor-pointer rounded-full',
                isChecked ? 'bg-gray-500' : 'bg-gray-300',
            )}
            onClick={onChange}
        >
            <div
                className={classNames(
                    'absolute top-0.5 left-0.5 size-4 rounded-full bg-white transition-transform',
                    isChecked ? 'translate-x-2' : null,
                )}
            />
        </button>
    )
}
