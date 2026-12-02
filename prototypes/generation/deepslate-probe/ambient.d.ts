declare module 'node:fs' {
	export function readFileSync(path: string | number, encoding: 'utf8'): string
	export function readdirSync(path: string): string[]
	export function statSync(path: string, options?: { throwIfNoEntry?: boolean }): { isDirectory(): boolean }
}

declare module 'node:path' {
	export function join(...parts: string[]): string
}

declare module 'node:crypto' {
	export function createHash(algorithm: string): { update(value: string): { digest(): Uint8Array } }
}

declare const process: {
	argv: string[]
	memoryUsage(): { heapUsed: number, rss: number }
}
