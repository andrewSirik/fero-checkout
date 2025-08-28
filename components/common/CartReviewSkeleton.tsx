'use client'

export default function CartReviewSkeleton() {
    return (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="md:col-span-2 space-y-3">
                {[...Array(3)].map((_, idx) => (
                    <div key={idx} className="card p-4 flex gap-4">
                        <div className="skeleton h-20 w-20" />
                        <div className="flex-1 space-y-2">
                            <div className="skeleton h-4 w-2/3" />
                            <div className="skeleton h-4 w-1/2" />
                            <div className="skeleton h-4 w-1/3" />
                        </div>
                    </div>
                ))}
            </div>

            <aside className="card p-4 h-fit space-y-3">
                <div className="flex justify-between">
                    <div className="skeleton h-4 w-20" />
                    <div className="skeleton h-4 w-10" />
                </div>
                <div className="flex justify-between">
                    <div className="skeleton h-4 w-20" />
                    <div className="skeleton h-4 w-10" />
                </div>
                <div className="h-px bg-gray-200" />
                <div className="flex justify-between items-center">
                    <div className="skeleton h-5 w-16" />
                    <div className="skeleton h-6 w-24" />
                </div>
            </aside>
        </div>
    )
}
