export function getPasswordErrors(password: string): string[] {
	const errors: string[] = [];

	let hasLowercase = false;
	let hasUppercase = false;
	let hasNumber = false;
	let hasSpecial = false;

	for (const char of password) {
		if (char >= "a" && char <= "z") {
			hasLowercase = true;
		} else if (char >= "A" && char <= "Z") {
			hasUppercase = true;
		} else if (char >= "0" && char <= "9") {
			hasNumber = true;
		} else if (char !== " ") {
			hasSpecial = true;
		}
	}

	if (password.length < 8) errors.push("A senha deve ter no mínimo 8 caracteres");
	if (!hasLowercase) errors.push("A senha deve ter uma letra minúscula");
	if (!hasUppercase) errors.push("A senha deve ter uma letra maiúscula");
	if (!hasNumber) errors.push("A senha deve ter um número");
	if (!hasSpecial) errors.push("A senha deve ter um caractere especial (ex.: @, #, !)");

	return errors;
}