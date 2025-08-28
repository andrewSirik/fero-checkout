'use client'

import {useEffect} from 'react'
import {useForm} from 'react-hook-form'
import {z} from 'zod'
import {zodResolver} from '@hookform/resolvers/zod'
import {useCheckout} from '@/store/checkout'
import type {ShippingInfo} from '@/lib/types'

const schema = z.object({
    name: z.string().min(2, 'Please enter your full name'),
    email: z.string().email('Enter a valid email'),
    address: z.string().min(5, 'Enter a valid address'),
    phone: z.string().min(7, 'Enter a valid phone')
})

export default function ShippingForm({onValid}: {onValid: () => void}) {
    const {shipping, setShipping} = useCheckout()

    const {
        register,
        handleSubmit,
        formState: {errors},
        setValue
    } = useForm<ShippingInfo>({
        resolver: zodResolver(schema),
        defaultValues: shipping ?? {name: '', email: '', address: '', phone: ''}
    })

    useEffect(() => {
        if (!shipping) return
        setValue('name', shipping.name)
        setValue('email', shipping.email)
        setValue('address', shipping.address)
        setValue('phone', shipping.phone)
    }, [shipping, setValue])

    const submit = (data: ShippingInfo) => {
        setShipping(data)
        onValid()
    }

    const Field = ({
        name,
        label,
        type = 'text'
    }: {
        name: keyof ShippingInfo
        label: string
        type?: string
    }) => (
        <div>
            <label className="label">{label}</label>
            <input type={type} className="input" {...register(name)} />
            {errors[name] && (
                <p className="mt-1 text-sm text-red-600">{errors[name]?.message as string}</p>
            )}
        </div>
    )

    return (
        <form onSubmit={handleSubmit(submit)} className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Field name="name" label="Full name" />
            <Field name="email" label="Email" type="email" />
            <div className="md:col-span-2">
                <Field name="address" label="Address" />
            </div>
            <Field name="phone" label="Phone" />
            <div className="md:col-span-2 mt-2">
                <button type="submit" className="btn btn-primary">
                    Continue to payment
                </button>
            </div>
        </form>
    )
}
