// Fixed: handle null/undefined input
export function formatDate(date) {
  if (!date) return 'Invalid Date';
  return date.toISOString().split('T')[0];
}

export function add(a, b) {
  return a + b;
}
