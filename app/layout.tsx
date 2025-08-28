import './globals.css'
import type {Metadata} from 'next'

export const metadata: Metadata = {
    title: 'FERO - Checkout',
    description: 'FERO'
}

export default function RootLayout({children}: {children: React.ReactNode}) {
    return (
        <html lang="en">
            <body className="min-h-screen">
                <header className="border-b border-gray-200">
                    <div className="container flex items-center justify-between py-4">
                        <div className="flex items-center gap-2">
                            <div className="h-8 w-8 rounded-lg bg-black" />
                            <span className="text-lg font-semibold tracking-tight">FERO</span>
                        </div>
                        <span className="text-sm text-gray-500">Fero - Quick Checkout</span>
                    </div>
                </header>
                <main className="container py-6">{children}</main>
                <footer className="border-t border-gray-200 mt-12 py-6 text-center text-xs text-gray-500">
                    Fero - Quick Checkout
                </footer>
            </body>
        </html>
    )
}
