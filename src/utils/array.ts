export function uniqueArray<T>(array: T[]): T[] {
  return Array.from(new Set(array));
}

export function flattenArray<T>(arrays: T[][]): T[] {
  return arrays.reduce((flat, current) => flat.concat(current), []);
}