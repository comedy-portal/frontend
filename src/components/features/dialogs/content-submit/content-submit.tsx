import { useFormik } from 'formik'
import * as yup from 'yup'

import { useDialog } from '@/components/providers/dialog-provider'
import { useToast } from '@/components/providers/toast-provider'
import { ExternalLink } from '@/components/ui/external-link'
import { Button } from '@/components/ui/forms/button'
import { Input } from '@/components/ui/forms/input'
import { Textarea } from '@/components/ui/forms/textarea'
import { messages } from '@/messages'
import { ContentProposalsAPI } from '@/utils/redux/services/content-proposals/content-proposals.api'
import { CreateProposalsInputs } from '@/utils/redux/services/content-proposals/content-proposals.types'

const TEXT_MAX_LENGTH = 500

const validationSchema = yup.object().shape({
    url: yup.string().trim().url('Введите корректный URL').required('Ссылка обязательна'),
    text: yup
        .string()
        .trim()
        .min(20, 'Минимальная длина описания 20 символов')
        .max(TEXT_MAX_LENGTH, `Максимальная длина описания ${TEXT_MAX_LENGTH} символов`),
})

export const ContentSubmit = () => {
    const dialog = useDialog()
    const toast = useToast()

    const [createProposal, { isLoading }] = ContentProposalsAPI.useCreateProposalMutation()

    const handleSendProposal = async (inputs: CreateProposalsInputs) => {
        const text = inputs.text?.trim()

        try {
            await createProposal({ url: inputs.url.trim(), ...(text ? { text } : {}) }).unwrap()
            toast.success('Предложение отправлено', 'Спасибо! Мы проверим его и, если всё подходит, добавим в каталог.')
            dialog.close()
        } catch (error) {
            console.error('Failed to send the content proposal', error)
            toast.error(messages.COMMON_ERROR, messages.COMMON_ERROR_MESSAGE)
        }
    }

    const formik = useFormik<CreateProposalsInputs>({
        initialValues: { url: '', text: '' },
        validateOnBlur: false,
        validateOnChange: false,
        validationSchema,
        onSubmit: handleSendProposal,
    })

    return (
        <div className="w-full space-y-4 sm:w-104">
            <h1 className="text-lg font-semibold">Предложить контент</h1>
            <hr className="border-gray-950" />
            <form className="flex flex-col gap-y-6" onSubmit={formik.handleSubmit}>
                <div className="flex flex-col gap-y-4">
                    <p className="text-sm text-gray-500">
                        Знаете спешл, шоу или комика, которых у&nbsp;нас ещё нет? Пришлите ссылку. Чем подробнее
                        описание, тем быстрее мы&nbsp;всё добавим.
                    </p>

                    <div className="flex flex-col gap-y-2">
                        <label htmlFor="content-submit-url" className="font-semibold">
                            Ссылка на&nbsp;видео или комика
                        </label>
                        <Input
                            id="content-submit-url"
                            name="url"
                            inputMode="url"
                            autoFocus
                            value={formik.values.url}
                            disabled={isLoading}
                            error={formik.errors.url}
                            onChange={formik.handleChange}
                        />
                    </div>

                    <div className="flex flex-col gap-y-2">
                        <label htmlFor="content-submit-text" className="font-semibold">
                            Описание
                        </label>
                        <Textarea
                            id="content-submit-text"
                            name="text"
                            rows={6}
                            maxLength={TEXT_MAX_LENGTH}
                            value={formik.values.text}
                            disabled={isLoading}
                            error={formik.errors.text}
                            onChange={formik.handleChange}
                        />
                    </div>

                    <p className="text-sm text-gray-500">
                        Посмотрите, какие{' '}
                        <ExternalLink href="/blog/content-formats" className="link">
                            форматы
                        </ExternalLink>{' '}
                        нам подходят.
                    </p>
                </div>

                <div className="flex gap-x-2">
                    <Button type="submit" isLoading={isLoading}>
                        Отправить
                    </Button>
                    <Button variant="outline" disabled={isLoading} onClick={dialog.close}>
                        Отменить
                    </Button>
                </div>
            </form>
        </div>
    )
}
