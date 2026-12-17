'use client'

import { useFormik } from 'formik'
import * as yup from 'yup'

import { useDialog } from '@/components/providers/dialog-provider'
import { ExternalLink } from '@/components/ui/external-link'
import { Button } from '@/components/ui/forms/button'
import { Textarea } from '@/components/ui/forms/textarea'
import { RatingBar } from '@/components/ui/rating-bar/rating-bar'

export type ReviewFormValues = {
    mark: number
    text: string
}

const REVIEW_TEXT_MAX_LENGTH = 2000

const validationSchema = yup.object().shape({
    mark: yup.number().min(1, 'Рейтинг обязателен').required('Рейтинг обязателен'),
    text: yup
        .string()
        .trim()
        .min(20, 'Минимальная длина текста отзыва 20 символов')
        .max(REVIEW_TEXT_MAX_LENGTH, `Максимальная длина текста отзыва ${REVIEW_TEXT_MAX_LENGTH} символов`),
})

type ReviewFormProps = {
    initialValues: ReviewFormValues
    isLoading: boolean
    onSubmit: (values: ReviewFormValues) => Promise<void>
}

export const ReviewForm = ({ initialValues, isLoading, onSubmit }: ReviewFormProps) => {
    const dialog = useDialog()

    const formik = useFormik({
        initialValues,
        validateOnBlur: false,
        validateOnChange: false,
        validationSchema,
        onSubmit,
    })

    const handleChangeMark = (mark: number) => {
        void formik.setFieldValue('mark', mark)
    }

    return (
        <form className="flex flex-col gap-y-6" onSubmit={formik.handleSubmit}>
            <div className="flex flex-col gap-y-4">
                <RatingBar
                    value={formik.values.mark}
                    caption="Рейтинг"
                    error={formik.errors.mark}
                    isEditable
                    onChange={handleChangeMark}
                />

                <div className="flex flex-col gap-y-2">
                    <label htmlFor="review-text" className="font-bold">
                        Отзыв
                    </label>
                    <Textarea
                        id="review-text"
                        name="text"
                        autoFocus
                        placeholder="Введите текст ..."
                        rows={6}
                        maxLength={REVIEW_TEXT_MAX_LENGTH}
                        value={formik.values.text}
                        disabled={isLoading}
                        error={formik.errors.text}
                        onChange={formik.handleChange}
                    />
                </div>

                <p className="text-sm text-gray-500">
                    Рецензия должна соответствовать{' '}
                    <ExternalLink href="/legal/terms-of-use" className="link">
                        правилам
                    </ExternalLink>
                    .
                </p>
            </div>

            <div className="flex gap-x-2">
                <Button type="submit" disabled={isLoading}>
                    Сохранить
                </Button>
                <Button variant="outline" disabled={isLoading} onClick={dialog.close}>
                    Отменить
                </Button>
            </div>
        </form>
    )
}
