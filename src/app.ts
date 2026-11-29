import { Hono } from 'hono';
import { handleInteractions } from './interactions/handler';

const app = new Hono<{ Bindings: Env }>();

app.get('/health', (c) => {
	return c.json({ status: 'ok' }, 200);
});

app.get('/', (c) => {
	return c.text('Hola');
});
app.post('/interactions', handleInteractions);
export default app;
