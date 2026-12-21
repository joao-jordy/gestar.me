export function normalizeDigits(value: string) {
  return value.replace(/\D/g, "");
}

export function isValidCpf(value: string) {
  const cpf = normalizeDigits(value);
  if (!/^\d{11}$/.test(cpf) || /^(\d)\1{10}$/.test(cpf)) return false;

  const calculateCheckDigit = (digits: string, factor: number) => {
    const total = digits
      .split("")
      .reduce((sum, digit, index) => sum + Number(digit) * (factor - index), 0);
    const remainder = (total * 10) % 11;
    return remainder === 10 ? 0 : remainder;
  };

  const first = calculateCheckDigit(cpf.slice(0, 9), 10);
  if (first !== Number(cpf[9])) return false;
  const second = calculateCheckDigit(cpf.slice(0, 10), 11);
  return second === Number(cpf[10]);
}

export function normalizeCpf(value: string) {
  const digits = normalizeDigits(value);
  if (digits.length !== 11) return digits;
  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
}

export function normalizeCep(value: string) {
  const digits = normalizeDigits(value);
  if (digits.length !== 8) return digits;
  return `${digits.slice(0, 5)}-${digits.slice(5)}`;
}
