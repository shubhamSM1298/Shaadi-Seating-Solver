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
  officeCategory: (body) => call("/api/office/category", "POST", body),
  proposeOfficeRsvp: (body) => call("/api/office/rsvp/propose", "POST", body),
  confirmOfficeRsvp: () => call("/api/office/rsvp/confirm", "POST"),
  cancelOfficeRsvp: () => call("/api/office/rsvp/cancel", "POST"),
  concertTickets: () => call("/api/concert/tickets"),
  createConcertTicket: (body) => call("/api/concert/tickets", "POST", body),
  updateConcertTicket: (ticketId, body) => call(`/api/concert/tickets/${encodeURIComponent(ticketId)}`, "PATCH", body),
  allocateConcertTickets: () => call("/api/concert/allocate", "POST"),
  mockConcertTickets: (body) => call("/api/concert/mock", "POST", body),
  proposeConcertRsvp: (body) => call("/api/concert/rsvp/propose", "POST", body),
  confirmConcertRsvp: () => call("/api/concert/rsvp/confirm", "POST"),
  cancelConcertRsvp: () => call("/api/concert/rsvp/cancel", "POST"),
  getRegistration: (theme) => call(`/api/registration/${encodeURIComponent(theme)}`),
  saveRegistrationConfig: (theme, body) => call(`/api/registration/${encodeURIComponent(theme)}/config`, "PUT", body),
  saveRegistrationTemplate: (theme, body) => call(`/api/registration/${encodeURIComponent(theme)}/templates`, "POST", body),
  addRegistrationGuest: (theme, body) => call(`/api/registration/${encodeURIComponent(theme)}/guests`, "POST", body),
  editRegistrationGuest: (theme, guestId, body) => call(`/api/registration/${encodeURIComponent(theme)}/guests/${encodeURIComponent(guestId)}`, "PUT", body),
  deleteRegistrationGuest: (theme, guestId) => call(`/api/registration/${encodeURIComponent(theme)}/guests/${encodeURIComponent(guestId)}`, "DELETE"),
  importRegistrationCsv: (theme, csvText) => call(`/api/registration/${encodeURIComponent(theme)}/import`, "POST", { csv_text: csvText }),
  syncRegistrationToSolver: (theme) => call(`/api/registration/${encodeURIComponent(theme)}/sync-to-solver`, "POST"),
  getLayouts: () => call("/api/layouts"),
  saveLayout: (body) => call("/api/layouts", "POST", body),
  deleteLayout: (id) => call(`/api/layouts/${encodeURIComponent(id)}`, "DELETE"),
  analyzeLayoutImage: (body) => call("/api/layouts/analyze-image", "POST", body),
  aiGenerateLayout: (body) => call("/api/layouts/ai-generate", "POST", body),
  validateLayout: (body) => call("/api/layouts/validate", "POST", body),
  awsS3UploadUrl: (body) => call("/api/aws/s3/upload-url", "POST", body),
  awsS3SaveLayout: (name, layout) => call("/api/aws/s3/layouts", "POST", { name, layout }),
  awsS3ListLayouts: () => call("/api/aws/s3/layouts"),
  updateConcertLayout: (sections) => call("/api/concert/layout", "PUT", { sections }),
  saveLayoutGeometry: (body) => call("/api/layout/geometry", "PUT", body),
  resetLayoutGeometry: () => call("/api/layout/geometry", "DELETE"),
  undo: () => call("/api/undo", "POST"),
  reset: (theme) => call("/api/reset", "POST", theme ? { theme } : {}),
  switchTheme: (theme) => call("/api/theme/switch", "POST", { theme }),
  generate: (body) => call("/api/generate", "POST", body || {}),
};
