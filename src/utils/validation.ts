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

// The same as `NAME_PATTERN` of the backend
const NAME_REGEX = /^(?=.*[\p{L}\p{N}])[\p{L}\p{M}\p{N}\s.,'’()_-]+$/u

// Limits come from the backend settings
const buildUsernameSchema = ({ minLength, maxLength }: SettingsEntity['validation']['username']) => {
    return yup
        .string()
        .trim()
        .min(minLength, `Минимальная длина ника ${formatCharactersCount(minLength)}`)
        .max(maxLength, `Максимальная длина ника ${formatCharactersCount(maxLength)}`)
        .matches(
            /^[a-zA-Z0-9_-]+$/,
            'Ник может содержать только латинские буквы, цифры и символы подчёркивания и дефиса',
        )
        .required('Введите ник')
}

const buildNameSchema = ({ maxLength }: SettingsEntity['validation']['name']) => {
    return yup
        .string()
        .trim()
        .max(maxLength, `Максимальная длина имени ${formatCharactersCount(maxLength)}`)
        .matches(NAME_REGEX, {
            message: 'Имя может содержать только буквы, цифры, пробелы и простые знаки вроде точки и дефиса',
            excludeEmptyString: true,
        })
}

export const buildUserNameFormSchema = (validation: SettingsEntity['validation']) => {
    return yup.object({
        name: buildNameSchema(validation.name),
        username: buildUsernameSchema(validation.username),
    })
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
        name: buildNameSchema(validation.name),
        username: buildUsernameSchema(validation.username),
        about: yup
            .string()
            .trim()
            .max(validation.about.maxLength, `Максимальная длина ${formatCharactersCount(validation.about.maxLength)}`),
        social: yup.object(Object.fromEntries(Object.values(SocialApp).map(app => [app, socialUsernameSchema]))),
    })
}
