import { ValidationError } from "../errors/errors";

export function hasMissingFields(...values: string[]): boolean {
	return values.some((value) => value === undefined || value === null || value === "");
}

export function readMinText(value: string, field: string, min: number): string {
	const text = String(value ?? "").trim();
	if (text.length < min) {
		throw new ValidationError(`O campo ${field} deve ter no mínimo ${min} caracteres`);
	}
	return text;
}

export function readValidPrice(value: string, field: string = "preço"): number {
	const num = Number(value);
	if (value === null || value === undefined || value === "" || num <= 0) {
		throw new ValidationError(`O campo ${field} deve ser um número maior que zero`);
	}
	return Math.round(num * 100) / 100;
}

export function readPositiveInteger(value: string, field: string): number {
	const num = Number(value);
	if (value === null || value === undefined || value === "" || !Number.isInteger(num) || num < 1) {
		throw new ValidationError(`O campo ${field} deve ser um número inteiro maior que zero`);
	}
	return num;
}
