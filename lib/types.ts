export type CartItem = {
    id: string
    name: string
    price: number
    qty: number
    image: string
}

export type PaymentMethod = {
    id: string
    label: string
    type: 'card' | 'paypal' | 'applepay' | 'googlepay'
}

export type PaymentMethodOptionProps = {
    method: PaymentMethod
    checked: boolean
    onChange: () => void
}

export type ShippingInfo = {
    name: string
    email: string
    address: string
    phone: string
}

export type PayRequest = {
    cart: CartItem[]
    shipping: ShippingInfo
    paymentMethodId: string
}

export type PayResponse = {
    ok: boolean
    orderId?: string
    message?: string
}

export type PaymentStepProps = {onSuccess: (orderId: string) => void}

export enum CheckoutStep {
    Cart = 0,
    Shipping = 1,
    Payment = 2
}

export type CheckoutState = {
    step: CheckoutStep
    cart: CartItem[]
    shipping: ShippingInfo | null
    paymentMethodId: string | null
    orderId: string | null

    setStep: (s: CheckoutStep) => void
    setCart: (items: CartItem[]) => void
    addOrUpdateItem: (item: CartItem) => void
    removeItem: (id: string) => void
    setQty: (id: string, qty: number) => void

    setShipping: (s: ShippingInfo) => void
    setPaymentMethodId: (id: string | null) => void
    setOrderId: (id: string | null) => void
    reset: () => void
}
