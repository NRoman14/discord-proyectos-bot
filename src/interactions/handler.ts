import type { Context } from 'hono';
import { InteractionResponseType, InteractionType } from 'discord-interactions';
import { verifyDiscordRequest } from './verify';
import { parseCreateProject } from '../commands/proyecto';
import { esAdministrador } from './permissions';
import { guardarProyecto, type NuevoProyecto } from '../projects/repository';
import { editarRespuestaOriginal } from '../discord/interactions';

export async function handleInteractions(c: Context<{ Bindings: Env }>) {
	const signature = c.req.header('X-Signature-Ed25519');
	const timestamp = c.req.header('X-Signature-Timestamp');

	// 1. TypeScript estrecha signature y timestamp de (string | undefined) a string
	if (!signature || !timestamp) {
		return c.text('Missing signature headers', 401);
	}

	const rawBody = await c.req.text();
	const isValid = await verifyDiscordRequest(rawBody, signature, timestamp, c.env.DISCORD_PUBLIC_KEY);

	if (!isValid) {
		return c.text('Invalid request signature', 401);
	}

	let interaction: unknown;
	try {
		interaction = JSON.parse(rawBody);
	} catch {
		return c.json({ error: 'Cuerpo JSON malformado' }, 400);
	}

	if (typeof interaction !== 'object' || interaction === null || !('type' in interaction)) {
		return c.json({ error: 'Formato de interacción inválido' }, 400);
	}

	if (interaction.type === InteractionType.PING) {
		return c.json({ type: InteractionResponseType.PONG });
	}

	if (interaction.type === InteractionType.APPLICATION_COMMAND) {
		if (!('data' in interaction)) {
			return c.json({ error: 'Falta data' }, 400);
		}
		const data = interaction.data;

		if (typeof data !== 'object' || data === null) {
			return c.json({ error: 'data debe ser un objeto' }, 400);
		}

		if (!('name' in data) || typeof data.name !== 'string') {
			return c.json({ error: 'Falta un nombre de comando válido' }, 400);
		}

		if (data.name === 'ping') {
			return c.json({
				type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
				data: {
					content: 'Pong',
				},
			});
		}

		if (data.name === 'proyecto') {
			if (!('member' in interaction)) {
				return c.json({
					type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
					data: { content: 'Los permisos no son válidos' },
				});
			}
			const member = interaction.member;
			if (typeof member !== 'object' || member === null) {
				return c.json({ error: 'member debe ser un objeto' }, 400);
			}
			if (!('permissions' in member)) {
				return c.json({
					type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
					data: { content: 'Los permisos no son válidos' },
				});
			}
			if (!esAdministrador(member.permissions)) {
				return c.json({
					type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
					data: { content: 'Solo los administradores pueden crear proyectos' },
				});
			}
			const input = parseCreateProject(data);
			if (input) {
				if (!('guild_id' in interaction) || typeof interaction.guild_id !== 'string' || interaction.guild_id.length === 0) {
					return c.json({ error: 'Falta un identificador de servidor válido' }, 400);
				}
				if (!('id' in interaction) || typeof interaction.id !== 'string' || interaction.id.length === 0) {
					return c.json({ error: 'Falta un identificador de interacción válido' }, 400);
				}
				if (
					!('application_id' in interaction) ||
					typeof interaction.application_id !== 'string' ||
					interaction.application_id.length === 0
				) {
					return c.json({ error: 'Falta un identificador de aplicación válido' }, 400);
				}
				if (!('token' in interaction) || typeof interaction.token !== 'string' || interaction.token.length === 0) {
					return c.json({ error: 'Falta un token de interacción válido' }, 400);
				}
				if (!('user' in member)) {
					return c.json({ error: 'Falta el usuario del miembro' }, 400);
				}
				const user = member.user;
				if (typeof user !== 'object' || user === null) {
					return c.json({ error: 'El usuario del miembro debe ser un objeto' }, 400);
				}
				if (!('id' in user) || typeof user.id !== 'string' || user.id.length === 0) {
					return c.json({ error: 'Falta un identificador de usuario válido' }, 400);
				}

				const nuevoProyecto: NuevoProyecto = {
					servidor_id: interaction.guild_id,
					interaccion_id: interaction.id,
					nombre: input.nombre,
					plantilla: input.plantilla,
					creado_por: user.id,
				};

				const applicationId = interaction.application_id;
				const token = interaction.token;

				async function procesarCreacion() {
					let mensaje: string;
					try {
						await guardarProyecto(c.env, nuevoProyecto);
						mensaje = 'Proyecto registrado. La creación de canales todavía está pendiente';
					} catch {
						mensaje = 'No se pudo confirmar el registro del proyecto';
					}
					await editarRespuestaOriginal(applicationId, token, mensaje);
				}

				c.executionCtx.waitUntil(
					procesarCreacion().catch(() => {
						console.error('No se pudo completar el procesamiento');
					}),
				);

				return c.json({
					type: InteractionResponseType.DEFERRED_CHANNEL_MESSAGE_WITH_SOURCE,
				});
			} else {
				return c.json({
					type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
					data: { content: 'Los parámetros de /proyecto crear no son válidos' },
				});
			}
		}

		return c.json({
			type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
			data: {
				content: 'Comando no soportado',
			},
		});
	}

	return c.json({ error: 'Tipo de interacción no soportado' }, 400);
}
