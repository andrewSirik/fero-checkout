import {NextResponse} from 'next/server'
import type {PayRequest} from '@/lib/types'

export async function POST(req: Request) {
    await new Promise((r) => setTimeout(r, 800))
    const body = (await req.json()) as PayRequest

    if (!body?.cart?.length || !body?.shipping || !body?.paymentMethodId) {
        return NextResponse.json({ok: false, message: 'Missing required data'}, {status: 400})
    }

    if (Math.random() < 0.2) {
        return NextResponse.json(
            {ok: false, message: 'Payment authorization declined'},
            {status: 402}
        )
    }

    const orderId = Math.random().toString(36).slice(2, 10).toUpperCase()
    return NextResponse.json({ok: true, orderId})
}
