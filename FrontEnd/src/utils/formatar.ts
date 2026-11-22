export function formatPrice(value: number): string {
    return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
}

export function onlyNumbers(text: string): string {
    return text.replace(/\D/g, "")
}
