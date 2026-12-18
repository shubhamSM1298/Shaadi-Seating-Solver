// Talks to the FastAPI backend. In development Vite forwards /api to port 8000.
const BASE = import.meta.env.VITE_API_URL || "";

async function call(path, method = "GET", body) {
  let res;
  try {
    res = await fetch(BASE + path, {
      method,
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    const err = new Error("offline");
    err.offline = true;
    throw err;
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const detail = data.detail;
    const err = new Error(typeof detail === "string" ? detail : detail?.message || "The request failed");
    err.detail = detail;
    err.status = res.status;
    throw err;
  }
  return data;
}

export const api = {
  wedding: () => call("/api/wedding"),
  solve: (body) => call("/api/solve", "POST", body || {}),
  rsvp: (body) => call("/api/rsvp", "POST", body || {}),
  undo: () => call("/api/undo", "POST"),
  reset: () => call("/api/reset", "POST"),
  generate: (body) => call("/api/generate", "POST", body || {}),
};
