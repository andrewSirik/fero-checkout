'use client'

import {useState} from 'react'
import {StepIndicator} from '@/components/common/StepIndicator'
import CartReview from '@/components/checkout/CartReview'
import ShippingForm from '@/components/checkout/ShippingForm'
import PaymentStep from '@/components/checkout/PaymentStep'
import {useCheckout} from '@/store/checkout'

export default function CheckoutPage() {
    const {step, setStep} = useCheckout()
    const [successId, setSuccessId] = useState<string | null>(null)

    const onSuccess = (orderId: string) => {
        setSuccessId(orderId)
    }

    if (successId) {
        return (
            <div className="mx-auto max-w-2xl text-center">
                <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-green-100 text-green-700 flex items-center justify-center text-2xl">
                    ✓
                </div>
                <h1 className="text-2xl font-semibold mb-2">Payment successful</h1>
                <p className="text-gray-600 mb-6">
                    Your order <span className="font-mono">#{successId}</span> has been placed.
                </p>
                <a href="/checkout" className="btn btn-secondary">
                    Start a new checkout
                </a>
            </div>
        )
    }

    return (
        <div className="mx-auto max-w-4xl">
            <h1 className="text-2xl font-semibold mb-2">Checkout</h1>
            <p className="text-sm text-gray-600 mb-4">Please complete the 3 steps below</p>

            <StepIndicator step={step} />

            <div className="space-y-6">
                {step === 0 && (
                    <section className="space-y-4">
                        <h2 className="text-lg font-semibold">1. Cart review</h2>
                        <CartReview />
                        <div className="flex justify-end">
                            <button className="btn btn-primary" onClick={() => setStep(1)}>
                                Continue
                            </button>
                        </div>
                    </section>
                )}

                {step === 1 && (
                    <section className="space-y-4">
                        <h2 className="text-lg font-semibold">2. Shipping information</h2>
                        <ShippingForm onValid={() => setStep(2)} />
                        <div className="flex justify-between">
                            <button className="btn" onClick={() => setStep(0)}>
                                Back
                            </button>
                        </div>
                    </section>
                )}

                {step === 2 && (
                    <section className="space-y-4">
                        <h2 className="text-lg font-semibold">3. Payment</h2>
                        <PaymentStep onSuccess={onSuccess} />
                        <div className="flex justify-between">
                            <button className="btn" onClick={() => setStep(1)}>
                                Back
                            </button>
                        </div>
                    </section>
                )}
            </div>
        </div>
    )
}
