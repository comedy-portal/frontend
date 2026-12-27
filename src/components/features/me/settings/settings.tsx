'use client'

import { useFormik } from 'formik'

import { useRouter } from 'next/navigation'

import { UsernameHint } from '@/components/features/common/username-hint'
import { useSettings } from '@/components/providers/settings-provider'
import { useToast } from '@/components/providers/toast-provider'
import { Button } from '@/components/ui/forms/button'
import { Checkbox } from '@/components/ui/forms/checkbox'
import { Input } from '@/components/ui/forms/input'
import { Textarea } from '@/components/ui/forms/textarea'
import { messages } from '@/messages'
import { userAPI } from '@/redux/services/user/user.api'
import { buildUserSettingsUrl } from '@/utils/helpers/urls'
import { useSaveUsername } from '@/utils/hooks/use-save-username'
import { CurrentUser, SocialLinks } from '@/utils/types/user'
import { buildSettingsFormSchema } from '@/utils/validation'

import { SettingsBlockChangeEmail } from './components/settings-block-change-email'
import { SettingsRequestDeleteAccount } from './components/settings-request-delete-account'
import { SettingsRequestPersonalData } from './components/settings-request-personal-data'
import { SettingsRevokeSessions } from './components/settings-revoke-sessions'
import { SettingsSocialLinks } from './components/settings-social-links'

type SettingsFormValues = {
    name: string
    username: string
    about: string
    social: SocialLinks
    isNewsletterSubscribed: boolean
}

type SettingsProps = {
    user: CurrentUser
}

export const Settings = ({ user }: SettingsProps) => {
    const router = useRouter()
    const settings = useSettings()
    const toast = useToast()
    const { saveUsername, isLoading: isSavingUsername } = useSaveUsername()

    const [updateSettings, { isLoading: isSavingSettings }] = userAPI.useUpdateSettingsMutation()

    const isLoading = isSavingUsername || isSavingSettings
    const validationSchema = buildSettingsFormSchema(settings.validation)

    const handleSaveSettings = async (inputs: SettingsFormValues) => {
        const values = normalizeSettingsFormValues(inputs)
        const isUsernameChanged = values.username.toLowerCase() !== user.username.toLowerCase()

        // The settings go first: after a failed username they are saved, and the page keeps its address
        try {
            await updateSettings({
                name: values.name,
                about: values.about,
                social: values.social,
                isNewsletterSubscribed: values.isNewsletterSubscribed,
            }).unwrap()
        } catch (error) {
            console.error('Failed to update the settings', error)
            toast.error(messages.COMMON_ERROR, messages.COMMON_ERROR_MESSAGE)
            return
        }

        if (isUsernameChanged) {
            const { isSaved, error } = await saveUsername(values.username)

            if (!isSaved) {
                formik.setErrors({ username: error })
                return
            }
        }

        formik.resetForm({ values })
        toast.success('Настройки сохранены')

        // The settings live at the profile address, which changes with the username
        if (isUsernameChanged) {
            router.replace(buildUserSettingsUrl(values.username.toLowerCase()))
        }

        router.refresh()
    }

    const formik = useFormik<SettingsFormValues>({
        initialValues: {
            name: user.name ?? '',
            username: user.username,
            about: user.about ?? '',
            social: user.social,
            isNewsletterSubscribed: user.isNewsletterSubscribed,
        },
        // The name is also saved by the dialog of the profile card, which is open over this form
        enableReinitialize: true,
        validateOnBlur: false,
        validateOnChange: false,
        validationSchema,
        onSubmit: handleSaveSettings,
    })

    const handleChangeSocialLinks = (social: SocialLinks) => {
        void formik.setFieldValue('social', social)
    }

    return (
        <div className="flex flex-col gap-y-8">
            <form className="flex flex-col gap-y-8" onSubmit={formik.handleSubmit}>
                <div className="flex flex-col gap-y-2 sm:w-1/2">
                    <label htmlFor="settings-name" className="text-sm font-semibold text-gray-700">
                        Имя
                    </label>
                    <Input
                        id="settings-name"
                        name="name"
                        autoComplete="name"
                        value={formik.values.name}
                        disabled={isLoading}
                        error={formik.errors.name}
                        onChange={formik.handleChange}
                    />
                    <p className="text-xs text-gray-500">
                        Видно в&nbsp;профиле и&nbsp;рядом с&nbsp;рецензиями. Если оставить поле пустым, вместо имени
                        будет ник.
                    </p>
                </div>

                <div className="flex flex-col gap-y-2 sm:w-1/2">
                    <label htmlFor="settings-username" className="text-sm font-semibold text-gray-700">
                        Ник
                    </label>
                    <Input
                        id="settings-username"
                        name="username"
                        value={formik.values.username}
                        disabled={isLoading}
                        error={formik.errors.username}
                        onChange={formik.handleChange}
                    />
                    <UsernameHint username={formik.values.username} />
                </div>

                <div className="flex flex-col gap-y-2">
                    <label htmlFor="settings-about" className="text-sm font-semibold text-gray-700">
                        О&nbsp;себе
                    </label>
                    <Textarea
                        id="settings-about"
                        name="about"
                        rows={5}
                        value={formik.values.about}
                        placeholder="Какой юмор вам нравится, кого из комиков советуете"
                        maxLength={settings.validation.about.maxLength}
                        disabled={isLoading}
                        error={formik.errors.about}
                        onChange={formik.handleChange}
                    />
                </div>

                <div className="flex flex-col gap-y-2 sm:w-1/2">
                    <div className="text-sm font-semibold text-gray-700">Соцсети</div>
                    <SettingsSocialLinks
                        value={formik.values.social}
                        errors={formik.errors.social}
                        isDisabled={isLoading}
                        onChange={handleChangeSocialLinks}
                    />
                </div>

                <div className="flex flex-col gap-y-2">
                    <div className="text-sm font-semibold text-gray-700">Рассылка</div>
                    <Checkbox
                        name="isNewsletterSubscribed"
                        label="Получать письма о новостях Камеди Портал"
                        checked={formik.values.isNewsletterSubscribed}
                        disabled={isLoading}
                        onChange={formik.handleChange}
                    />
                </div>

                <div>
                    <Button type="submit" disabled={!formik.dirty} isLoading={isLoading} className="w-full sm:w-auto">
                        Сохранить настройки
                    </Button>
                </div>
            </form>

            <div>
                <SettingsBlockChangeEmail />
                <SettingsRequestPersonalData />
                <SettingsRevokeSessions />
                <SettingsRequestDeleteAccount />
            </div>
        </div>
    )
}

// The backend saves social usernames without "@" and drops empty ones, the form shows what is saved
const normalizeSettingsFormValues = ({
    name,
    username,
    about,
    social,
    isNewsletterSubscribed,
}: SettingsFormValues): SettingsFormValues => {
    const socialLinks = Object.entries(social)
        .map(([app, appUsername]) => [app, appUsername.trim().replace(/^@/, '')])
        .filter(([, appUsername]) => appUsername !== '')

    return {
        name: name.replace(/\s+/g, ' ').trim(),
        username: username.trim(),
        about: about.trim(),
        social: Object.fromEntries(socialLinks),
        isNewsletterSubscribed,
    }
}
