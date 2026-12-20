// 65000 -> "65 000 UZS"
export function formatUZS(amount: number): string {
  const digits = Math.round(amount).toString();
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' UZS';
}
