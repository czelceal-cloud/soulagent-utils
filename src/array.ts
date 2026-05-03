export function groupBy<T>(arr: T[], key: keyof T): Record<string, T[]> { return arr.reduce((acc, item) => { const k = String(item[key]); acc[k] = acc[k] || []; acc[k].push(item); return acc; }, {} as Record<string, T[]>); }
export function unique<T>(arr: T[]): T[] { return [...new Set(arr)]; }
export function chunk<T>(arr: T[], size: number): T[][] { const result: T[][] = []; for (let i = 0; i < arr.length; i += size) result.push(arr.slice(i, i + size)); return result; }
