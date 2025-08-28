'use client'

import {useEffect, useMemo, useState} from 'react'
import type {CartItem} from '@/lib/types'
import {money} from '@/lib/format'
import {useCheckout} from '@/store/checkout'
import {delay} from '@/lib/delay'
import CartReviewSkeleton from '@/components/common/CartReviewSkeleton'

export default function CartReview() {
    const {cart, setCart} = useCheckout()
    const [loading, setLoading] = useState<boolean>(cart.length === 0)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        if (cart.length) return
        const ac = new AbortController()

        const load = async () => {
            setLoading(true)
            setError(null)
            try {
                const [res] = await Promise.all([
                    fetch('/api/cart', {signal: ac.signal}),
                    delay(2000)
                ])
                if (!res.ok) throw new Error('Failed to load cart')
                const data = (await res.json()) as CartItem[]
                if (!ac.signal.aborted) setCart(data)
            } catch (e: any) {
                if (e?.name === 'AbortError') return
                setError(e?.message ?? 'Unknown error')
            } finally {
                setLoading(false)
            }
        }

        load()
        return () => ac.abort()
    }, [cart.length, setCart])

    const total = useMemo(() => cart.reduce((sum, i) => sum + i.price * i.qty, 0), [cart])

    const isLoading = loading || (cart.length === 0 && !error)
    if (isLoading) return <CartReviewSkeleton />

    if (error) {
        return (
            <div className="card p-4">
                <p className="text-red-600 font-medium mb-2">Failed to load cart</p>
                <p className="text-sm text-gray-600 mb-4">{error}</p>
                <button className="btn btn-primary" onClick={() => location.reload()}>
                    Retry
                </button>
            </div>
        )
    }

    return (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="md:col-span-2 space-y-3">
                {cart.map((item) => (
                    <div key={item.id} className="card p-4 flex gap-4">
                        <img
                            src={item.image}
                            alt=""
                            className="h-20 w-20 rounded-xl object-cover border border-gray-200"
                        />
                        <div className="flex-1">
                            <div className="flex justify-between">
                                <h3 className="font-medium">{item.name}</h3>
                                <span className="font-medium">{money(item.price)}</span>
                            </div>
                            <p className="text-sm text-gray-500">Qty: {item.qty}</p>
                            <p className="text-sm text-gray-500">
                                Subtotal: {money(item.qty * item.price)}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            <aside className="card p-4 h-fit">
                <div className="flex justify-between text-sm mb-1">
                    <span>Items</span>
                    <span>{cart.length}</span>
                </div>
                <div className="flex justify-between text-sm mb-3">
                    <span>Shipping</span>
                    <span>Free</span>
                </div>
                <div className="flex justify-between text-lg font-semibold">
                    <span>Total</span>
                    <span>{money(total)}</span>
                </div>
            </aside>
        </div>
    )
}
