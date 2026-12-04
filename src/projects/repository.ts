import { crearSupabase } from '../database/supabase';
import type { Plantilla } from './templates';

export type NuevoProyecto = {
	servidor_id: string;
	interaccion_id: string;
	nombre: string;
	plantilla: Plantilla;
	creado_por: string;
};

export async function guardarProyecto(env: Env, datos: NuevoProyecto): Promise<{ id: string }> {
	const cliente = crearSupabase(env);
	const { data, error } = await cliente
		.from('proyectos')
		.insert(datos)
		.select('id')
		.single();

	if (error) {
		throw error;
	}

	if (!data || typeof data.id !== 'string') {
		throw new Error('Supabase no devolvió un identificador de proyecto válido');
	}

	return { id: data.id };
}
