// Book a discovery call in Hex Digital's sandbox: list the times, request the
// first, then read the call back. The sandbox holds, emails and books nothing.
// Run with Node 22.18 or later: node examples/typescript/book-in-sandbox.ts

const API = 'https://www.hexdigital.com/api/v1/sandbox';

interface Time {
  start: string;
  end: string;
  label: string;
}

interface Problem {
  code: string;
  detail: string;
}

async function call<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API}${path}`, init);
  const body = await response.json();
  if (!response.ok) {
    const problem = body as Problem;
    throw new Error(`${response.status} ${problem.code}: ${problem.detail}`);
  }
  return body as T;
}

/** Every time on offer, following nextCursor page by page. */
async function allTimes(): Promise<Time[]> {
  const times: Time[] = [];
  let cursor: string | null = null;
  do {
    const query = cursor ? `?cursor=${encodeURIComponent(cursor)}` : '';
    const page = await call<{ times: Time[]; nextCursor: string | null }>(
      `/discovery-calls/times${query}`,
    );
    times.push(...page.times);
    cursor = page.nextCursor;
  } while (cursor);
  return times;
}

const times = await allTimes();
if (times.length === 0) throw new Error('No times on offer.');
for (const time of times.slice(0, 5)) console.log(time.label);

const held = await call<{ id: string; status: string; label: string; message?: string }>(
  '/discovery-calls',
  {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'Idempotency-Key': crypto.randomUUID() },
    body: JSON.stringify({
      start: times[0].start,
      relationship: 'prospective-client',
      name: 'Sam Example',
      email: 'confirms@example.com',
      company: 'Example Ltd',
      role: 'Head of Digital',
      exploring: ['Website redesign'],
      timing: 'Want to start this quarter',
      budget: 'Being agreed',
      summary:
        'We want to rebuild our marketing site on a headless CMS and would like to talk through the approach.',
    }),
  },
);
console.log(held.status, held.label, held.message ?? '');

const status = await call<{ status: string }>(`/discovery-calls/${held.id}`);
console.log('Now:', status.status);
