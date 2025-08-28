'use client'

import type {PaymentMethodOptionProps} from '@/lib/types'

export default function PaymentMethodOption({method, checked, onChange}: PaymentMethodOptionProps) {
    const id = `pm-${method.id}`
    return (
        <label
            htmlFor={id}
            className="flex items-center gap-3 rounded-xl border border-gray-200 p-3 hover:bg-gray-50 cursor-pointer"
        >
            <input id={id} type="radio" name="payment" checked={checked} onChange={onChange} />
            <span className="font-medium">{method.label}</span>
        </label>
    )
}
