import { createClient } from '@supabase/supabase-js';

export function crearSupabase(env: Env) {
	const cliente = createClient(env.SUPABASE_URL, env.SUPABASE_SECRET_KEY, {
		auth: {
			persistSession: false,
			autoRefreshToken: false,
			detectSessionInUrl: false,
		},
	});
	return cliente;
}
