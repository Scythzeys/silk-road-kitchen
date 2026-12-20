// Uzbek phone numbers: +998 and 9 digits, for example +998 90 123 45 67.

// keeps only the 9 digits after +998 (the guest types only these)
export function cleanPhone(input: string): string {
  let digits = input.replace(/\D/g, '');
  if (digits.startsWith('998') && digits.length > 9) digits = digits.slice(3);
  return digits.slice(0, 9);
}

export function isValidPhone(nineDigits: string): boolean {
  return /^\d{9}$/.test(nineDigits);
}

// "901234567" -> "+998 90 123 45 67"
export function formatPhone(nineDigits: string): string {
  const d = nineDigits;
  return `+998 ${d.slice(0, 2)} ${d.slice(2, 5)} ${d.slice(5, 7)} ${d.slice(7, 9)}`.trim();
}
