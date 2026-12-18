import * as yup from 'yup'

import { TOP_SPECIAL_YEARS } from '@/utils/constants'
import { ContentType } from '@/utils/enums/common'

// Type guards

const CONTENT_TYPES = new Set<string>(Object.values(ContentType))

export const isContentType = (value: string): value is ContentType => {
    return CONTENT_TYPES.has(value)
}

export const isTopSpecialYear = (value: number): value is (typeof TOP_SPECIAL_YEARS)[number] => {
    return (TOP_SPECIAL_YEARS as readonly number[]).includes(value)
}

// Forms

const EMAIL_REGEX =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/

export const emailSchema = yup.string().trim().required('Введите почту').matches(EMAIL_REGEX, 'Введите почту')

const usernameSchema = yup
    .string()
    .trim()
    .min(2, 'Минимальная длина имени пользователя 2 символа')
    .max(25, 'Максимальная длина имени пользователя 25 символов')
    .matches(
        /^[a-zA-Z0-9_-]+$/,
        'Имя пользователя может содержать только латинские буквы, цифры и символы подчеркивания и дефиса',
    )
    .required('Имя пользователя обязательно')

export const usernameFormSchema = yup.object({
    username: usernameSchema,
})
