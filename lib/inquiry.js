// Inquiry submission adapter.
// The prototype has NO backend: `submitInquiry` validates and packages the payload, then
// resolves locally. To connect a backend, set NEXT_PUBLIC_INQUIRY_ENDPOINT (or replace the
// body of this function) — the payload is already a multipart FormData ready to POST.

export const INQUIRY_ENDPOINT = process.env.NEXT_PUBLIC_INQUIRY_ENDPOINT || "";

export function buildFormData(values, files) {
  const fd = new FormData();
  Object.entries(values).forEach(([k, v]) => fd.append(k, Array.isArray(v) ? v.join(", ") : v ?? ""));
  files.forEach((f) => fd.append("references", f, f.name));
  return fd;
}

export async function submitInquiry(values, files) {
  const body = buildFormData(values, files);
  if (INQUIRY_ENDPOINT) {
    const res = await fetch(INQUIRY_ENDPOINT, { method: "POST", body });
    if (!res.ok) throw new Error(`Submission failed (${res.status})`);
    return { delivered: true, reference: res.headers.get("x-reference") || null };
  }
  // No backend configured: simulate latency, do not pretend it was delivered.
  await new Promise((r) => setTimeout(r, 900));
  return { delivered: false, reference: `VDC-${Date.now().toString(36).toUpperCase()}` };
}
