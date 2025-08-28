import type {PayRequest, PayResponse, PaymentMethod} from '@/lib/types'

export async function getPaymentMethods(signal?: AbortSignal): Promise<PaymentMethod[]> {
    const r = await fetch('/api/payment-methods', {signal})
    if (!r.ok) throw new Error('Failed to load payment methods')
    return r.json()
}

export async function pay(req: PayRequest): Promise<PayResponse> {
    const r = await fetch('/api/pay', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(req),
    })
    const json = await r.json().catch(() => ({}))
    if (!r.ok || !json?.ok) {
        const msg = json?.message || 'Payment failed'
        throw new Error(msg)
    }
    return json as PayResponse
}
