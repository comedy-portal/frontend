import * as yup from 'yup'

import { ContentType, SocialApp } from '@/utils/enums/common'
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

const SOCIAL_USERNAME_REGEX = /^@?[a-zA-Z0-9._-]+$/

// Limits come from the backend settings
const buildUsernameSchema = ({ minLength, maxLength }: SettingsEntity['validation']['username']) => {
    return yup
        .string()
        .trim()
        .min(minLength, `Минимальная длина имени пользователя ${formatCharactersCount(minLength)}`)
        .max(maxLength, `Максимальная длина имени пользователя ${formatCharactersCount(maxLength)}`)
        .matches(
            /^[a-zA-Z0-9_-]+$/,
            'Имя пользователя может содержать только латинские буквы, цифры и символы подчёркивания и дефиса',
        )
        .required('Имя пользователя обязательно')
}

export const buildUsernameFormSchema = (limits: SettingsEntity['validation']['username']) => {
    return yup.object({ username: buildUsernameSchema(limits) })
}

// An empty social username removes the link, so only a filled one is checked
export const buildSettingsFormSchema = (validation: SettingsEntity['validation']) => {
    const socialUsernameSchema = yup
        .string()
        .trim()
        .max(
            validation.socialUsername.maxLength,
            `Максимальная длина ${formatCharactersCount(validation.socialUsername.maxLength)}`,
        )
        .matches(SOCIAL_USERNAME_REGEX, {
            message: 'Укажите только имя пользователя из латинских букв, цифр и символов . _ -',
            excludeEmptyString: true,
        })

    return yup.object({
        username: buildUsernameSchema(validation.username),
        about: yup
            .string()
            .trim()
            .max(validation.about.maxLength, `Максимальная длина ${formatCharactersCount(validation.about.maxLength)}`),
        social: yup.object(Object.fromEntries(Object.values(SocialApp).map(app => [app, socialUsernameSchema]))),
    })
}
