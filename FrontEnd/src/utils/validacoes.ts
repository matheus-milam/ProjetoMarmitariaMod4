import { somenteNumeros } from "./formatar";

// Mesmas regras do backend (validators/cpf.ts e validators/senha.ts)
export function cpfValido(cpf: string): boolean {
    const numeros = somenteNumeros(cpf)

    if (numeros.length !== 11 || /^(\d)\1{10}$/.test(numeros)) return false

    for (let tamanho = 9; tamanho <= 10; tamanho++) {
        let soma = 0
        for (let i = 0; i < tamanho; i++) {
            soma += Number(numeros[i]) * (tamanho + 1 - i)
        }
        const digito = ((soma * 10) % 11) % 10
        if (digito !== Number(numeros[tamanho])) return false
    }

    return true
}

export function errosDaSenha(senha: string): string[] {
    const erros: string[] = []

    if (senha.length < 8) erros.push("Mínimo de 8 caracteres")
    if (!/[a-z]/.test(senha)) erros.push("Uma letra minúscula")
    if (!/[A-Z]/.test(senha)) erros.push("Uma letra maiúscula")
    if (!/[0-9]/.test(senha)) erros.push("Um número")
    if (!/[^a-zA-Z0-9 ]/.test(senha)) erros.push("Um caractere especial (ex.: @, #, !)")

    return erros
}
