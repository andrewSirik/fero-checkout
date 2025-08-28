'use client'

import {useCallback, useEffect, useMemo, useState} from 'react'
import type {PaymentMethod, PaymentStepProps} from '@/lib/types'
import {useCheckout} from '@/store/checkout'
import {money} from '@/lib/format'
import {getPaymentMethods, pay} from '@/lib/api'
import PaymentMethodOption from '../payment/PaymentMethodOption'

export default function PaymentStep({onSuccess}: PaymentStepProps) {
    const {cart, shipping, paymentMethodId, setPaymentMethodId, setOrderId, reset} = useCheckout()
    const [methods, setMethods] = useState<PaymentMethod[]>([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [submitting, setSubmitting] = useState(false)
    const [submitError, setSubmitError] = useState<string | null>(null)

    useEffect(() => {
        if (methods.length) return
        const ac = new AbortController()
        setLoading(true)
        setError(null)
        getPaymentMethods(ac.signal)
            .then(setMethods)
            .catch((e) => {
                if (e?.name === 'AbortError') return
                setError(e?.message ?? 'Unknown error')
            })
            .finally(() => setLoading(false))
        return () => ac.abort()
    }, [methods.length])

    const total = useMemo(() => cart.reduce((sum, i) => sum + i.price * i.qty, 0), [cart])

    const payNow = useCallback(async () => {
        if (!paymentMethodId || !shipping) return
        setSubmitting(true)
        setSubmitError(null)
        try {
            const res = await pay({cart, shipping, paymentMethodId})
            setOrderId(res.orderId!)
            onSuccess(res.orderId!)
            reset()
        } catch (e: any) {
            setSubmitError(e?.message ?? 'Payment failed')
        } finally {
            setSubmitting(false)
        }
    }, [paymentMethodId, shipping, cart, setOrderId, onSuccess, reset])

    if (loading && !methods.length) {
        return (
            <div className="space-y-3">
                {[...Array(3)].map((_, i) => (
                    <div key={i} className="skeleton h-12 w-full" />
                ))}
            </div>
        )
    }

    if (error) {
        return (
            <div className="card p-4">
                <p className="text-red-600 font-medium mb-2">Failed to load payment methods</p>
                <p className="text-sm text-gray-600 mb-4">{error}</p>
                <button className="btn btn-primary" onClick={() => location.reload()}>
                    Retry
                </button>
            </div>
        )
    }

    return (
        <div className="space-y-4">
            <div className="card p-4">
                <h3 className="font-semibold mb-3">Select a payment method</h3>
                <div className="space-y-2">
                    {methods.map((m) => (
                        <PaymentMethodOption
                            key={m.id}
                            method={m}
                            checked={paymentMethodId === m.id}
                            onChange={() => setPaymentMethodId(m.id)}
                        />
                    ))}
                </div>
            </div>

            <div className="card p-4 flex items-center justify-between">
                <div>
                    <p className="text-sm text-gray-500">Total to pay</p>
                    <p className="text-lg font-semibold">{money(total)}</p>
                </div>
                <button
                    className="btn btn-primary"
                    disabled={!paymentMethodId || submitting}
                    onClick={payNow}
                >
                    {submitting ? 'Processing...' : 'Pay now'}
                </button>
            </div>

            {submitError && (
                <p className="text-red-600 text-sm" aria-live="assertive">
                    {submitError}
                </p>
            )}
        </div>
    )
}
