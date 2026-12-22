export function slugify(input: string): string {
  if (typeof input !== 'string') {
    throw new TypeError('slugify expects a string');
  }
  return input
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
