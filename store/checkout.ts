'use client'

import {create} from 'zustand'
import {persist, createJSONStorage} from 'zustand/middleware'
import {CheckoutState, CheckoutStep} from '@/lib/types'

const initialState: Omit<
    CheckoutState,
    | 'setStep'
    | 'setCart'
    | 'addOrUpdateItem'
    | 'removeItem'
    | 'setQty'
    | 'setShipping'
    | 'setPaymentMethodId'
    | 'setOrderId'
    | 'reset'
> = {
    step: CheckoutStep.Cart,
    cart: [],
    shipping: null,
    paymentMethodId: null,
    orderId: null
}

export const useCheckout = create<CheckoutState>()(
    persist(
        (set, get) => ({
            ...initialState,

            setStep: (s) => set({step: s}),
            setCart: (items) => set({cart: items}),

            addOrUpdateItem: (item) => {
                const next = [...get().cart]
                const i = next.findIndex((x) => x.id === item.id)
                if (i >= 0) {
                    next[i] = {...next[i], ...item}
                } else {
                    next.push(item)
                }
                set({cart: next})
            },

            removeItem: (id) => {
                set({cart: get().cart.filter((x) => x.id !== id)})
            },

            setQty: (id, qty) => {
                if (qty <= 0) {
                    set({cart: get().cart.filter((x) => x.id !== id)})
                    return
                }
                set({cart: get().cart.map((x) => (x.id === id ? {...x, qty} : x))})
            },

            setShipping: (s) => set({shipping: s}),
            setPaymentMethodId: (id) => set({paymentMethodId: id}),
            setOrderId: (id) => set({orderId: id}),

            reset: () => set({...initialState})
        }),
        {
            name: 'fero-checkout',
            version: 1,
            storage: createJSONStorage(() => localStorage),
            migrate: (persisted, version) => {
                return persisted as any
            },
            onRehydrateStorage: () => (state) => {
                // const s = state?.()
            }
        }
    )
)

export const useCheckoutStep = () => useCheckout((s) => s.step)
export const useCheckoutCart = () => useCheckout((s) => s.cart)
export const useCheckoutTotals = () => {
    const cart = useCheckout((s) => s.cart)
    const items = cart.reduce((n, i) => n + i.qty, 0)
    const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0)
    return {items, total}
}
export const useShipping = () => useCheckout((s) => s.shipping)
export const usePayment = () => ({
    paymentMethodId: useCheckout((s) => s.paymentMethodId),
    setPaymentMethodId: useCheckout((s) => s.setPaymentMethodId)
})
