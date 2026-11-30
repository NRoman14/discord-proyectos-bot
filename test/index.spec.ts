import { exports } from 'cloudflare:workers';
import { describe, it, expect } from 'vitest';

describe('GET /', () => {
	it('responde con Hello World!', async () => {
		const response = await exports.default.fetch('https://example.com/');
		expect(response.status).toBe(200);
		expect(await response.text()).toBe('Hello World!');
	});
});

describe('GET /health', () => {
	it('devuelve HTTP 200 y un JSON con status ok', async () => {
		const response = await exports.default.fetch('https://example.com/health');
		expect(response.status).toBe(200);
		expect(await response.json()).toEqual({ status: 'ok' });
	});
});

describe('POST /interactions', () => {
	it('rechazar peticiones sin firma de Discord', async () => {
		const response = await exports.default.fetch('https://example.com/interactions', { method: 'POST' });
		expect(response.status).toBe(401);
		expect(await response.text()).toBe('Missing signature headers');
	});
});
