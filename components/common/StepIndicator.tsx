'use client'

import clsx from 'clsx'
import {steps} from '@/lib/constants'

export function StepIndicator({step}: {step: 0 | 1 | 2}) {
    return (
        <ol className="mb-6 flex items-center gap-3">
            {steps.map((label, i) => (
                <li key={label} className="flex items-center gap-2">
                    <span
                        className={clsx(
                            'flex h-8 w-8 items-center justify-center rounded-full border text-sm',
                            i <= step
                                ? 'bg-black text-white border-black'
                                : 'bg-white text-gray-500 border-gray-300'
                        )}
                    >
                        {i + 1}
                    </span>
                    <span
                        className={clsx(
                            'text-sm font-medium',
                            i <= step ? 'text-black' : 'text-gray-500'
                        )}
                    >
                        {label}
                    </span>
                    {i < steps.length - 1 && <span className="mx-2 h-px w-8 bg-gray-300" />}
                </li>
            ))}
        </ol>
    )
}
