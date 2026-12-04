export async function editarRespuestaOriginal(applicationId: string, token: string, contenido: string): Promise<void> {
	const url = `https://discord.com/api/v10/webhooks/${applicationId}/${token}/messages/@original`;
	const respuesta = await fetch(url, {
		method: 'PATCH',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({
			content: contenido,
			allowed_mentions: { parse: [] },
		}),
	});

	if (!respuesta.ok) {
		throw new Error(`No se pudo editar la respuesta de Discord (${respuesta.status})`);
	}
}
