export function isValidCpf(cpf: string): boolean {
  if (!/^\d{11}$/.test(cpf) || cpf === cpf[0].repeat(11)) return false;

  for (const size of [9, 10]) {
    let sum = 0;
    for (let i = 0; i < size; i++) {
      sum += Number(cpf[i]) * (size + 1 - i);
    }
    const digit = ((sum * 10) % 11) % 10;
    if (digit !== Number(cpf[size])) return false;
  }

  return true;
}
