import { ValidationError } from "../errors/errors";

export function camposFaltando(...valores: string[]): boolean {
	return valores.some((valor) => valor === undefined || valor === null || valor === "");
}

export function lerTextoMinimo(valor: string, campo: string, minimo: number): string {
	const texto = String(valor ?? "").trim();
	if (texto.length < minimo) {
		throw new ValidationError(`O campo ${campo} deve ter no mínimo ${minimo} caracteres`);
	}
	return texto;
}

export function lerPrecoValido(valor: string, campo: string = "preço"): number {
	const numero = Number(valor);
	if (valor === null || valor === undefined || valor === "" || numero <= 0) {
		throw new ValidationError(`O campo ${campo} deve ser um número maior que zero`);
	}
	return Math.round(numero * 100) / 100;
}

export function lerInteiroPositivo(valor: string, campo: string): number {
	const numero = Number(valor);
	if (valor === null || valor === undefined || valor === "" || !Number.isInteger(numero) || numero < 1) {
		throw new ValidationError(`O campo ${campo} deve ser um número inteiro maior que zero`);
	}
	return numero;
}
