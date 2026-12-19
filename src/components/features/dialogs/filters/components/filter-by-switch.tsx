import { Switcher } from '@/components/ui/forms/switcher'

type FilterBySwitchProps = {
    label: string
    isChecked: boolean
    onChange: () => void
}

export const FilterBySwitch = ({ label, isChecked, onChange }: FilterBySwitchProps) => {
    return (
        <label className="flex cursor-pointer items-center justify-between gap-x-2">
            <span className="text-sm">{label}</span>
            <Switcher label={label} isChecked={isChecked} onChange={onChange} />
        </label>
    )
}
