import { verifyKey } from 'discord-interactions';

export function verifyDiscordRequest(rawBody: string, signature: string, timestamp: string, publicKey: string): Promise<boolean> {
	return verifyKey(rawBody, signature, timestamp, publicKey);
}
