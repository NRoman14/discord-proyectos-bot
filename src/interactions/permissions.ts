export function esAdministrador(permisos: unknown): boolean {
	if (typeof permisos !== 'string') {
		return false;
	}
	const esCodigoNumerico = /^[0-9]+$/.test(permisos);
	if (!esCodigoNumerico) {
		return false;
	}
	const opciones = BigInt(permisos);
	const ADMINISTRADOR = 8n;
	return (opciones & ADMINISTRADOR) === ADMINISTRADOR;
}
