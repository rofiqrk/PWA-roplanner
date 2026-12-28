import { getStore, connectLambda } from '@netlify/blobs';

// Stores only today's RoPlanner agenda, keyed by the user's pairing code.
// The code acts as the shared secret between the app and Ode.
// Classic (v1) handler format so manual API deploys register it correctly.
const CODE_RE = /^ode-[a-f0-9]{36}$/;

const CORS = {
  'Access-Control-Allow-Origin': 'https://rofiqrk.github.io',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

function reply(statusCode, obj) {
  return {
    statusCode,
    headers: { 'Content-Type': 'application/json', ...CORS },
    body: JSON.stringify(obj),
  };
}

export const handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers: CORS, body: '' };
  }
  connectLambda(event);
  const store = getStore('roplanner-ode-sync');

  if (event.httpMethod === 'POST') {
    let body;
    try { body = JSON.parse(event.body || ''); }
    catch { return reply(400, { ok: false, error: 'invalid json' }); }
    if (!CODE_RE.test(body?.code || '') || !body?.agenda) {
      return reply(400, { ok: false, error: 'invalid code or agenda' });
    }
    await store.setJSON(body.code, body.agenda);
    return reply(200, { ok: true, updatedAt: body.agenda.updatedAt || null });
  }

  if (event.httpMethod === 'GET') {
    const code = event.queryStringParameters?.code || '';
    if (!CODE_RE.test(code)) return reply(400, { ok: false, error: 'invalid code' });
    const agenda = await store.get(code, { type: 'json' });
    if (!agenda) return reply(404, { ok: false, error: 'not found' });
    return reply(200, { ok: true, agenda });
  }

  return reply(405, { ok: false, error: 'method not allowed' });
};
