import * as yup from 'yup'

import { ContentType } from '@/utils/enums/common'
import { formatCharactersCount } from '@/utils/helpers/plural'
import { SettingsEntity } from '@/utils/types/settings'

// Type guards

const CONTENT_TYPES = new Set<string>(Object.values(ContentType))

export const isContentType = (value: string): value is ContentType => {
    return CONTENT_TYPES.has(value)
}

// Forms

const EMAIL_REGEX =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/

export const emailSchema = yup.string().trim().required('Введите почту').matches(EMAIL_REGEX, 'Введите почту')

// Limits come from the backend settings
export const buildUsernameFormSchema = ({ minLength, maxLength }: SettingsEntity['validation']['username']) => {
    return yup.object({
        username: yup
            .string()
            .trim()
            .min(minLength, `Минимальная длина имени пользователя ${formatCharactersCount(minLength)}`)
            .max(maxLength, `Максимальная длина имени пользователя ${formatCharactersCount(maxLength)}`)
            .matches(
                /^[a-zA-Z0-9_-]+$/,
                'Имя пользователя может содержать только латинские буквы, цифры и символы подчеркивания и дефиса',
            )
            .required('Имя пользователя обязательно'),
    })
}
