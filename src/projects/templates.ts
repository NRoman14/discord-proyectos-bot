export const plantillas = ['basica', 'hackaton'] as const;
export type Plantilla = (typeof plantillas)[number];

type Seccion = {
	nombre: string;
	formato: 'texto' | 'audio';
};

const BASE: Seccion[] = [
	{ nombre: 'general', formato: 'texto' },
	{ nombre: 'tareas', formato: 'texto' },
	{ nombre: 'recursos', formato: 'texto' },
	{ nombre: 'General', formato: 'audio' },
];

export const formatos: Record<Plantilla, Seccion[]> = {
	basica: [...BASE],
	hackaton: [
		...BASE,
		{ nombre: 'plan-del-evento', formato: 'texto' },
		{ nombre: 'bugs-y-dudas', formato: 'texto' },
		{ nombre: 'github', formato: 'texto' },
	],
};
