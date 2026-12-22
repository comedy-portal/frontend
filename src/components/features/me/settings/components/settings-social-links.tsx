import { ChangeEvent } from 'react'

import { XIcon } from 'lucide-react'

import Image from 'next/image'

import { Input } from '@/components/ui/forms/input'
import { Select } from '@/components/ui/forms/select'
import { socialAppsDict } from '@/utils/dict/social-apps'
import { SocialApp } from '@/utils/enums/common'
import { SocialLinks } from '@/utils/types/user'

type SettingsSocialLinksProps = {
    value: SocialLinks
    errors?: Partial<Record<SocialApp, string>>
    isDisabled: boolean
    onChange: (value: SocialLinks) => void
}

// A link is added empty: the user types the username, an empty one is not saved
export const SettingsSocialLinks = ({ value, errors, isDisabled, onChange }: SettingsSocialLinksProps) => {
    const addedApps = socialAppsDict.filter(item => item.app in value)
    const availableApps = socialAppsDict.filter(item => !(item.app in value))

    const handleAddLink = (event: ChangeEvent<HTMLSelectElement>) => {
        onChange({ ...value, [event.target.value]: '' })
    }

    const handleChangeUsername = (event: ChangeEvent<HTMLInputElement>) => {
        onChange({ ...value, [event.target.name]: event.target.value })
    }

    const handleRemoveLink = (app: SocialApp) => {
        const { [app]: _removed, ...links } = value
        onChange(links)
    }

    return (
        <div className="flex flex-col gap-y-3">
            {availableApps.length > 0 ? (
                // The select always shows the placeholder: choosing an app adds its row below.
                // The empty space under the remove buttons keeps it as wide as the inputs
                <div className="flex gap-x-2">
                    <Select
                        options={availableApps.map(item => ({ value: item.app, label: item.label }))}
                        placeholder="Добавить соцсеть"
                        value=""
                        aria-label="Добавить соцсеть"
                        disabled={isDisabled}
                        className="flex-1"
                        onChange={handleAddLink}
                    />
                    <div className="w-10 shrink-0" />
                </div>
            ) : null}

            {addedApps.map(item => (
                <div key={`settings-social-link-${item.app}`} className="flex items-start gap-x-2">
                    <div className="relative flex-1">
                        <Image
                            src={item.icon}
                            alt=""
                            aria-hidden="true"
                            width={20}
                            height={20}
                            className="pointer-events-none absolute top-2.5 left-3 z-10 size-5 object-contain"
                        />
                        <Input
                            name={item.app}
                            value={value[item.app] ?? ''}
                            placeholder={`Имя пользователя в ${item.label}`}
                            aria-label={`Имя пользователя в ${item.label}`}
                            disabled={isDisabled}
                            error={errors?.[item.app]}
                            className="pl-10"
                            onChange={handleChangeUsername}
                        />
                    </div>

                    <button
                        type="button"
                        aria-label={`Удалить ${item.label}`}
                        disabled={isDisabled}
                        className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-lg text-gray-500 hover:bg-gray-200 hover:text-gray-950 disabled:cursor-no-drop disabled:opacity-30"
                        onClick={() => handleRemoveLink(item.app)}
                    >
                        <XIcon size={18} />
                    </button>
                </div>
            ))}
        </div>
    )
}
