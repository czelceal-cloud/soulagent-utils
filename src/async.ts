export function sleep(ms: number): Promise<void> { return new Promise(resolve => setTimeout(resolve, ms)); }
export async function retry<T>(fn: () => Promise<T>, retries: number = 3): Promise<T> { try { return await fn(); } catch (e) { if (retries <= 1) throw e; return retry(fn, retries - 1); } }
