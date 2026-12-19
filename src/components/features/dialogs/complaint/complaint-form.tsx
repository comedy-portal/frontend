import { useFormik } from 'formik'
import * as yup from 'yup'

import { useDialog } from '@/components/providers/dialog-provider'
import { useSettings } from '@/components/providers/settings-provider'
import { Button } from '@/components/ui/forms/button'
import { Input } from '@/components/ui/forms/input'
import { Radio } from '@/components/ui/forms/radio'
import { complaintReasons } from '@/messages'
import { ComplaintReasons } from '@/utils/enums/common'
import { formatCharactersCount } from '@/utils/helpers/plural'
import { ReviewComplaintInputs } from '@/utils/redux/services/reviews/reviews.types'
import { SettingsEntity } from '@/utils/types/settings'

const REASONS = Object.values(ComplaintReasons)

const buildValidationSchema = ({ text }: SettingsEntity['validation']['complaint']) => {
    return yup.object().shape({
        text: yup
            .string()
            .trim()
            .min(text.minLength, `Минимальная длина текста жалобы ${formatCharactersCount(text.minLength)}`)
            .max(text.maxLength, `Максимальная длина текста жалобы ${formatCharactersCount(text.maxLength)}`),
    })
}

type ComplaintFormProps = {
    initialValues: ReviewComplaintInputs
    isLoading: boolean
    onSubmit: (inputs: ReviewComplaintInputs) => Promise<void>
}

export const ComplaintForm = ({ initialValues, isLoading, onSubmit }: ComplaintFormProps) => {
    const dialog = useDialog()
    const settings = useSettings()

    const formik = useFormik({
        initialValues,
        validateOnBlur: false,
        validateOnChange: false,
        validationSchema: buildValidationSchema(settings.validation.complaint),
        onSubmit,
    })

    return (
        <form className="flex flex-col gap-y-6" onSubmit={formik.handleSubmit}>
            <div className="flex flex-col gap-y-4">
                <div className="flex flex-col gap-y-2">
                    {REASONS.map(reason => (
                        <Radio
                            key={`complaint-reason-${reason}`}
                            id={reason}
                            name="reason"
                            value={reason}
                            checked={formik.values.reason === reason}
                            onChange={formik.handleChange}
                        >
                            {complaintReasons[reason]}
                        </Radio>
                    ))}
                </div>

                <Input
                    type="text"
                    name="text"
                    value={formik.values.text}
                    placeholder="Введите текст жалобы..."
                    aria-label="Текст жалобы"
                    error={formik.errors.text}
                    onChange={formik.handleChange}
                />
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
    )
}
