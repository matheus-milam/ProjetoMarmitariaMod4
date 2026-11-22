export function onlyNumbers(text: string): string {
	return text.replace(/\D/g, "");
}

export function isValidCpf(cpf: string): boolean {
	const digits = onlyNumbers(cpf);

	if (digits.length !== 11) return false;
	if (digits === digits[0].repeat(11)) return false;

	const digitList = digits.split("").map(Number);

	let sum = 0;
	for (let i = 0; i < 9; i++) {
		sum += digitList[i] * (10 - i);
	}
	let firstDigit = (sum * 10) % 11;
	if (firstDigit === 10) firstDigit = 0;
	if (firstDigit !== digitList[9]) return false;

	sum = 0;
	for (let i = 0; i < 10; i++) {
		sum += digitList[i] * (11 - i);
	}
	let secondDigit = (sum * 10) % 11;
	if (secondDigit === 10) secondDigit = 0;

	return secondDigit === digitList[10];
}