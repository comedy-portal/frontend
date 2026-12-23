import { NextResponse } from 'next/server'

import { getContentById } from '@/services/content/content'
import { getContentPlayback } from '@/services/content/content-playback'

type Params = Promise<{ id: string }>

// For content the browser gets from the API itself (the random pick): only the server can check a YouTube video
export async function GET(_request: Request, props: { params: Params }) {
    const params = await props.params
    const content = await getContentById(Number(params.id))

    return NextResponse.json(await getContentPlayback(content.metaInfo?.links))
}
