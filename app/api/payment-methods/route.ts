import {NextResponse} from 'next/server'

const methods = [
    {id: 'pm-card', label: 'Credit/Debit Card', type: 'card'},
    {id: 'pm-paypal', label: 'PayPal', type: 'paypal'},
    {id: 'pm-applepay', label: 'Apple Pay', type: 'applepay'}
]

export async function GET() {
    await new Promise((r) => setTimeout(r, 400))
    return NextResponse.json(methods)
}
