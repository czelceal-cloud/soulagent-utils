export function capitalize(str: string): string { return str.charAt(0).toUpperCase() + str.slice(1); }
export function truncate(str: string, length: number = 50): string { return str.length <= length ? str : `${str.slice(0, length)}...`; }
export function slugify(str: string): string { return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''); }
