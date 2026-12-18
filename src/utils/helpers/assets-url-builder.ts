import { ASSETS_BASE_URL } from '@/utils/constants'

export type AssetCategory = 'comedians' | 'groups' | 'venues'

export const assetsUrlBuilder = (category: AssetCategory, fileName: string) => {
    return `${ASSETS_BASE_URL}/${category}/${fileName.replace(/^\/+/, '')}`
}
