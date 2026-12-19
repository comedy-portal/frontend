import { useFormik } from 'formik'
import * as yup from 'yup'

import { useDialog } from '@/components/providers/dialog-provider'
import { useSettings } from '@/components/providers/settings-provider'
import { ExternalLink } from '@/components/ui/external-link'
import { Button } from '@/components/ui/forms/button'
import { Textarea } from '@/components/ui/forms/textarea'
import { RatingBar } from '@/components/ui/rating-bar/rating-bar'
import { formatCharactersCount } from '@/utils/helpers/plural'
import { SettingsEntity } from '@/utils/types/settings'

export type ReviewFormValues = {
    mark: number
    text: string
}

const buildValidationSchema = ({ mark, text }: SettingsEntity['validation']['review']) => {
    return yup.object().shape({
        mark: yup.number().min(mark.min, 'Рейтинг обязателен').required('Рейтинг обязателен'),
        text: yup
            .string()
            .trim()
            .min(text.minLength, `Минимальная длина текста отзыва ${formatCharactersCount(text.minLength)}`)
            .max(text.maxLength, `Максимальная длина текста отзыва ${formatCharactersCount(text.maxLength)}`)
            .when('mark', {
                is: (value: number) => isReviewTextRequired(value, text.requiredMaxMark),
                then: schema => schema.required(buildRequiredTextMessage(text.requiredMaxMark)),
            }),
    })
}

// A low mark (the red zone of the rating) needs a text that explains it, the backend checks the same
const isReviewTextRequired = (mark: number, requiredMaxMark: number) => {
    return mark >= 1 && mark <= requiredMaxMark
}

const buildRequiredTextMessage = (requiredMaxMark: number) => {
    return `Для оценки от 1 до ${requiredMaxMark} отзыв обязателен`
}

type ReviewFormProps = {
    initialValues: ReviewFormValues
    isLoading: boolean
    onSubmit: (values: ReviewFormValues) => Promise<void>
}

export const ReviewForm = ({ initialValues, isLoading, onSubmit }: ReviewFormProps) => {
    const dialog = useDialog()
    const settings = useSettings()

    const { review } = settings.validation

    const formik = useFormik({
        initialValues,
        validateOnBlur: false,
        validateOnChange: false,
        validationSchema: buildValidationSchema(review),
        onSubmit,
    })

    const isTextRequired = isReviewTextRequired(formik.values.mark, review.text.requiredMaxMark)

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
                    <div className="flex items-baseline justify-between gap-x-4">
                        <label htmlFor="review-text" className="font-bold">
                            Отзыв
                        </label>
                        <span className="text-sm text-gray-500">
                            {isTextRequired
                                ? `Обязателен для оценки от 1 до ${review.text.requiredMaxMark}`
                                : 'Необязательно'}
                        </span>
                    </div>
                    <Textarea
                        id="review-text"
                        name="text"
                        autoFocus
                        placeholder={`Что понравилось и что нет, от ${formatCharactersCount(review.text.minLength)}`}
                        aria-required={isTextRequired}
                        rows={6}
                        maxLength={review.text.maxLength}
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
                <Button type="submit" isLoading={isLoading}>
                    Сохранить
                </Button>
                <Button variant="outline" disabled={isLoading} onClick={dialog.close}>
                    Отменить
                </Button>
            </div>
        </form>
    )
}
