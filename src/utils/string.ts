export function capitalizeFirstLetter(string: string): string {
  if (string.length === 0) return string;
  return string.charAt(0).toUpperCase() + string.slice(1);
}

export function truncateString(string: string, maxLength: number): string {
  if (string.length <= maxLength) {
    return string;
  }
  return string.substring(0, maxLength) + '...';
}