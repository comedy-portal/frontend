'use client'

import { useState } from 'react'

import { useFormik } from 'formik'
import * as yup from 'yup'

import { useToast } from '@/components/providers/toast-provider'
import { Button } from '@/components/ui/forms/button'
import { Input } from '@/components/ui/forms/input'
import { Textarea } from '@/components/ui/forms/textarea'
import { messages } from '@/messages'
import { ContentProposalsAPI } from '@/utils/redux/services/content-proposals/content-proposals.api'
import { CreateProposalsInputs } from '@/utils/redux/services/content-proposals/content-proposals.types'

const validationSchema = yup.object().shape({
    url: yup.string().trim().url('Введите корректный URL').required('Ссылка на видео обязательна'),
    text: yup
        .string()
        .trim()
        .min(20, 'Минимальная длина текста отзыва 20 символов')
        .max(500, 'Максимальная длина текста отзыва 500 символов'),
})

export const ContentSubmit = () => {
    const toast = useToast()

    const [isSubmitted, setIsSubmitted] = useState(false)

    const [createProposal, { isLoading }] = ContentProposalsAPI.useCreateProposalMutation()

    const handleSendProposal = async (inputs: CreateProposalsInputs) => {
        const text = inputs.text?.trim()

        try {
            await createProposal({ url: inputs.url.trim(), ...(text ? { text } : {}) }).unwrap()
            setIsSubmitted(true)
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

    const handleStartNewProposal = () => {
        setIsSubmitted(false)
        formik.resetForm()
    }

    if (isSubmitted) {
        return (
            <div className="flex w-full flex-col gap-y-4 sm:w-104">
                <h2 className="text-lg font-semibold">Спасибо за предложение!</h2>
                <p className="text-gray-600">Ваше предложение было успешно отправлено на рассмотрение.</p>
                <div className="mt-4">
                    <Button size="sm" onClick={handleStartNewProposal}>
                        Отправить еще одно предложение
                    </Button>
                </div>
            </div>
        )
    }

    return (
        <form className="flex flex-col gap-y-8" onSubmit={formik.handleSubmit}>
            <div className="flex flex-col gap-y-2">
                <label htmlFor="content-submit-url" className="text-sm font-semibold text-gray-700">
                    Ссылка на видео, комика или площадку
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
                <label htmlFor="content-submit-text" className="text-sm font-semibold text-gray-700">
                    Описание
                </label>
                <Textarea
                    id="content-submit-text"
                    name="text"
                    rows={12}
                    value={formik.values.text}
                    disabled={isLoading}
                    error={formik.errors.text}
                    onChange={formik.handleChange}
                />
            </div>

            <div className="flex gap-x-2">
                <Button type="submit" disabled={isLoading || !formik.dirty} className="w-full sm:w-auto">
                    Отправить предложение
                </Button>
            </div>
        </form>
    )
}
