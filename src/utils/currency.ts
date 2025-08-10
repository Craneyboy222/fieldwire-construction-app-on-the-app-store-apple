export function formatCurrency(amount: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency
  }).format(amount);
}

export function parseCurrency(value: string): number {
  const number = Number(value.replace(/[^0-9.-]+/g,""));
  if (isNaN(number)) {
    throw new Error('Invalid currency format');
  }
  return number;
}