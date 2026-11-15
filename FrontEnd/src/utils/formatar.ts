export function formatarPreco(valor: number): string {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
}

export function somenteNumeros(texto: string): string {
    return texto.replace(/\D/g, "")
}
