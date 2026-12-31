import { getStore } from '@netlify/blobs';

const headers = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store, no-cache, must-revalidate',
  'X-Content-Type-Options': 'nosniff',
};

const reply = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers });

export default async (request) => {
  try {
    // Create the Blobs store for each invocation so a module-level
    // instance cannot keep using an expired runtime token.
    const store = getStore('theo-novi-wedding-wishes');

    if (request.method === 'GET') {
      const { blobs } = await store.list({ prefix: 'wishes/' });
      const entries = await Promise.all(
        blobs.map(async ({ key }) =>
          store.get(key, { type: 'json', consistency: 'strong' })
        )
      );

      const wishes = entries
        .filter(Boolean)
        .sort((a, b) =>
          String(b.createdAt).localeCompare(String(a.createdAt))
        )
        .slice(0, 500);

      return reply({ wishes });
    }

    if (request.method === 'POST') {
      const body = await request.json();
      const name =
        typeof body.name === 'string'
          ? body.name.trim().replace(/\s+/g, ' ')
          : '';
      const message =
        typeof body.message === 'string' ? body.message.trim() : '';

      if (!name || !message) {
        return reply({ error: 'Please enter your name and wishes.' }, 400);
      }
      if (name.length > 70 || message.length > 500) {
        return reply({ error: 'Your entry is too long.' }, 400);
      }

      if (body.website) return reply({ ok: true });

      const wish = {
        id: crypto.randomUUID(),
        name,
        message,
        createdAt: new Date().toISOString(),
      };

      await store.setJSON(`wishes/${wish.id}`, wish);
      return reply({ ok: true, wish }, 201);
    }

    return reply({ error: 'Method not allowed.' }, 405);
  } catch (error) {
    console.error('Wedding wishes function error:', error);
    return reply({ error: 'Unable to load or save wishes right now.' }, 500);
  }
};
