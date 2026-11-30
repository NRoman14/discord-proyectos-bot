const applicationId = process.env.DISCORD_APPLICATION_ID;
const guildId = process.env.DISCORD_GUILD_ID;
const botToken = process.env.DISCORD_BOT_TOKEN;

if (!applicationId || !applicationId.trim()) {
	throw new Error('Falta la variable de entorno: DISCORD_APPLICATION_ID');
}

if (!guildId || !guildId.trim()) {
	throw new Error('Falta la variable de entorno: DISCORD_GUILD_ID');
}

if (!botToken || !botToken.trim()) {
	throw new Error('Falta la variable de entorno: DISCORD_BOT_TOKEN');
}

console.log('Configuración cargada correctamente');

const ping = {
	name: 'ping',
	description: 'Comprueba que el bot responde',
	type: 1,
};

const proyecto = {
	name: 'proyecto',
	description: 'Administra proyectos',
	type: 1,
	options: [
		{
			name: 'crear',
			description: 'Crea un proyecto',
			type: 1,
			options: [
				{
					name: 'nombre',
					description: 'Nombre del proyecto',
					type: 3,
					required: true,
				},
				{
					name: 'plantilla',
					description: 'Plantilla inicial del proyecto',
					type: 3,
					required: true,
					choices: [
						{
							name: 'Básica',
							value: 'basica',
						},
						{
							name: 'Hackatón',
							value: 'hackaton',
						},
					],
				},
			],
		},
	],
};

async function registerCommand(command: typeof ping | typeof proyecto) {
	const url = `https://discord.com/api/v10/applications/${applicationId}/guilds/${guildId}/commands`;

	const response = await fetch(url, {
		method: 'POST',
		headers: {
			Authorization: `Bot ${botToken}`,
			'Content-Type': 'application/json',
		},
		body: JSON.stringify(command),
	});

	if (!response.ok) {
		const errorText = await response.text();
		throw new Error(`Error al registrar el comando (${response.status}): ${errorText}`);
	}

	console.log(`Comando /${command.name} registrado correctamente`);
}

async function main() {
	await registerCommand(ping);
	await registerCommand(proyecto);
}

main().catch((error) => {
	console.error('Error registrando el comando:', error);
	process.exitCode = 1;
});
