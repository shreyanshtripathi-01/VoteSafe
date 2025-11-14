export type ApiResponse<T> = { ok: boolean } & T;

export async function uploadDocument(sessionId: string, docId: string, file: File) {
  const form = new FormData();
  form.append('sessionId', sessionId);
  form.append('docId', docId);
  form.append('file', file);

  const res = await fetch('/api/upload', {
    method: 'POST',
    body: form,
  });
  if (!res.ok) throw new Error(`Upload failed: ${res.status}`);
  return res.json() as Promise<ApiResponse<{ path: string; url?: string }>>;
}

export async function verifyDocuments(sessionId: string) {
  const res = await fetch('/api/verify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sessionId }),
  });
  if (!res.ok) throw new Error(`Verify failed: ${res.status}`);
  return res.json() as Promise<ApiResponse<{ verified: boolean }>>;
}

export async function generateVoterId(sessionId: string) {
  const res = await fetch('/api/generate-voter-id', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sessionId }),
  });
  if (!res.ok) throw new Error(`Generate voter id failed: ${res.status}`);
  return res.json() as Promise<ApiResponse<{ voterId: string }>>;
}

export async function health() {
  const res = await fetch('/api/health');
  return res.json();
}

export async function submitRegistration(sessionId: string) {
  const res = await fetch('/api/submit-registration', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sessionId }),
  });
  if (!res.ok) throw new Error(`Submit failed: ${res.status}`);
  return res.json() as Promise<ApiResponse<{ submitted: boolean }>>;
}

export async function getSessionStatus(sessionId: string) {
  const params = new URLSearchParams({ sessionId });
  const res = await fetch(`/api/session-status?${params}`);
  if (!res.ok) throw new Error(`Status fetch failed: ${res.status}`);
  return res.json() as Promise<ApiResponse<{ data: any }>>;
}
