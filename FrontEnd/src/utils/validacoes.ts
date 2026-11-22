import { onlyNumbers } from "./formatar";

// Mesmas regras do backend (validators/cpf.ts e validators/senha.ts)
export function isValidCpf(cpf: string): boolean {
    const digits = onlyNumbers(cpf)

    if (digits.length !== 11 || /^(\d)\1{10}$/.test(digits)) return false

    for (let size = 9; size <= 10; size++) {
        let sum = 0
        for (let i = 0; i < size; i++) {
            sum += Number(digits[i]) * (size + 1 - i)
        }
        const digit = ((sum * 10) % 11) % 10
        if (digit !== Number(digits[size])) return false
    }

    return true
}

export function getPasswordErrors(password: string): string[] {
    const errors: string[] = []

    if (password.length < 8) errors.push("Mínimo de 8 caracteres")
    if (!/[a-z]/.test(password)) errors.push("Uma letra minúscula")
    if (!/[A-Z]/.test(password)) errors.push("Uma letra maiúscula")
    if (!/[0-9]/.test(password)) errors.push("Um número")
    if (!/[^a-zA-Z0-9 ]/.test(password)) errors.push("Um caractere especial (ex.: @, #, !)")

    return errors
}
