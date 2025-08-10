import { format, parseISO, isValid } from 'date-fns';

export function formatDate(date: Date | string, dateFormat = 'yyyy-MM-dd'): string {
  if (typeof date === 'string') {
    date = parseISO(date);
  }
  if (!isValid(date)) {
    throw new Error('Invalid date');
  }
  return format(date, dateFormat);
}

export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}