import { NotFound } from '@/components/features/not-found/not-found'
import { getSettings } from '@/services/settings/settings'
import { getCurrentTopSpecialYear } from '@/utils/helpers/top-specials'

export default async function NotFoundPage() {
    const settings = await getSettings()

    return <NotFound topSpecialYear={getCurrentTopSpecialYear(settings.topSpecials.years)} />
}
