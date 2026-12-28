import { getStore } from '@netlify/blobs';

// Stores only today's RoPlanner agenda, keyed by the user's pairing code.
// The code acts as the shared secret between the app and Ode.
const CODE_RE = /^ode-[a-f0-9]{36}$/;

export default async (req) => {
  const store = getStore('roplanner-ode-sync');
  const url = new URL(req.url);

  if (req.method === 'POST') {
    let body;
    try { body = await req.json(); } catch { return Response.json({ ok: false, error: 'invalid json' }, { status: 400 }); }
    if (!CODE_RE.test(body?.code || '') || !body?.agenda) {
      return Response.json({ ok: false, error: 'invalid code or agenda' }, { status: 400 });
    }
    await store.setJSON(body.code, body.agenda);
    return Response.json({ ok: true, updatedAt: body.agenda.updatedAt || null });
  }

  if (req.method === 'GET') {
    const code = url.searchParams.get('code') || '';
    if (!CODE_RE.test(code)) return Response.json({ ok: false, error: 'invalid code' }, { status: 400 });
    const agenda = await store.get(code, { type: 'json' });
    if (!agenda) return Response.json({ ok: false, error: 'not found' }, { status: 404 });
    return Response.json({ ok: true, agenda });
  }

  return Response.json({ ok: false, error: 'method not allowed' }, { status: 405 });
};
