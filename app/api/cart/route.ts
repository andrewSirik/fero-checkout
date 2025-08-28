import {NextResponse} from 'next/server'

export async function GET() {
    const res = await fetch('https://fakestoreapi.com/products?limit=3')
    const data = await res.json()

    const cart = data.map((item: any, idx: number) => ({
        id: `sku-${item.id}`,
        name: item.title,
        price: item.price,
        qty: idx === 1 ? 2 : 1,
        image: item.image
    }))

    return NextResponse.json(cart)
}
