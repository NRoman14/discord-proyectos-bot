import { describe, it, expect } from 'vitest';
import { parseCreateProject } from '../src/commands/proyecto';

describe('parseCreateProject', () => {
	it('rechaza una entrada nula', () => {
		expect(parseCreateProject(null)).toBeNull();
	});
	it('acepta una configuración válida', () => {
		const entrada = {
			options: [
				{
					name: 'crear',
					type: 1,
					options: [
						{
							name: 'nombre',
							type: 3,
							value: 'test',
						},
						{
							name: 'plantilla',
							type: 3,
							value: 'basica',
						},
					],
				},
			],
		};
		expect(parseCreateProject(entrada)).toEqual({ nombre: 'test', plantilla: 'basica' });
	});

	it('rechaza una plantilla desconocida', () => {
		const entrada = {
			options: [
				{
					name: 'crear',
					type: 1,
					options: [
						{ name: 'nombre', type: 3, value: 'test' },
						{ name: 'plantilla', type: 3, value: 'otra' },
					],
				},
			],
		};
		expect(parseCreateProject(entrada)).toBeNull();
	});

	it('rechaza un nombre compuesto únicamente por espacios', () => {
		const entrada = {
			options: [
				{
					name: 'crear',
					type: 1,
					options: [
						{ name: 'nombre', type: 3, value: '   ' },
						{ name: 'plantilla', type: 3, value: 'basica' },
					],
				},
			],
		};
		expect(parseCreateProject(entrada)).toBeNull();
	});
});
