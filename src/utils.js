// BUG: does not handle null/undefined input
export function formatDate(date) {
  return date.toISOString().split('T')[0];
}

export function add(a, b) {
  return a + b;
}
