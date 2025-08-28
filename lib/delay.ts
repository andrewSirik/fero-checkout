export const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

export type AsyncState<T> = {
    data: T | null
    loading: boolean
    error: string | null
}
