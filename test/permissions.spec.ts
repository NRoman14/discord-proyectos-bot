import { describe, it, expect } from 'vitest';
import { esAdministrador } from '../src/interactions/permissions';

describe('esAdministrador', () => {
	it('Permisos de administrador', () => {
		expect(esAdministrador('8')).toBe(true);
	});
	it('Administrador junto con otro permiso', () => {
		expect(esAdministrador('24')).toBe(true);
	});
	it('Otro permiso sin administrador', () => {
		expect(esAdministrador('16')).toBe(false);
	});
	it('Ningún permiso', () => {
		expect(esAdministrador('0')).toBe(false);
	});
	it('Texto inválido', () => {
		expect(esAdministrador('abc')).toBe(false);
	});
	it('Cadena vacía', () => {
		expect(esAdministrador('')).toBe(false);
	});
	it('Entrada que no es texto', () => {
		expect(esAdministrador(null)).toBe(false);
	});
	it('Número en lugar de cadena', () => {
		expect(esAdministrador(8)).toBe(false);
	});
});
