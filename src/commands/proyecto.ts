import { plantillas } from '../projects/templates';
import type { Plantilla } from '../projects/templates';

type CreateProjectInput = {
	nombre: string;
	plantilla: Plantilla;
};

function esPlantilla(value: unknown): value is Plantilla {
	return plantillas.some((plantilla) => plantilla === value);
}

export function parseCreateProject(data: unknown): CreateProjectInput | null {
	if (typeof data !== 'object' || data === null) {
		return null;
	}

	if (!('options' in data) || !Array.isArray(data.options)) {
		return null;
	}

	if (data.options.length !== 1) {
		return null;
	}

	const subcommand: unknown = data.options[0];
	if (typeof subcommand !== 'object' || subcommand === null) {
		return null;
	}

	if (!('type' in subcommand) || subcommand.type !== 1 || !('name' in subcommand) || subcommand.name !== 'crear') {
		return null;
	}

	if (!('options' in subcommand) || !Array.isArray(subcommand.options)) {
		return null;
	}

	let nombre: string | undefined;
	let plantilla: Plantilla | undefined;

	for (const item of subcommand.options) {
		const option: unknown = item;

		if (typeof option !== 'object' || option === null) {
			return null;
		}
		if (
			!('name' in option) ||
			typeof option.name !== 'string' ||
			!('type' in option) ||
			option.type !== 3 ||
			!('value' in option) ||
			typeof option.value !== 'string'
		) {
			return null;
		}

		if (option.name === 'nombre') {
			if (nombre !== undefined) {
				return null;
			}
			nombre = option.value.trim();
		} else if (option.name === 'plantilla') {
			if (plantilla !== undefined) {
				return null;
			}
			if (!esPlantilla(option.value)) {
				return null;
			}
			plantilla = option.value;
		} else {
			return null;
		}
	}
	if (!nombre || plantilla === undefined) {
		return null;
	}
	return { nombre, plantilla };
}
