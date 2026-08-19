export class PortalApiError extends Error {
  constructor(public readonly status: number, message: string, public readonly body?: unknown) {
    super(message);
  }
}

export type PortalSession =
  | { authenticated: false }
  | { authenticated: true; username: string; roles: string[]; permissions: string[] };

const PORTAL_PREFIX = "/portal-api/dev-portal";
const CORE_PREFIX = `${PORTAL_PREFIX}/smos`;

async function parseResponse(response: Response) {
  if (response.status === 204) return undefined;
  const contentType = response.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) return response.json().catch(() => undefined);
  return response.text().catch(() => undefined);
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const isJson = typeof init.body === "string";
  const response = await fetch(path, {
    credentials: "include",
    headers: {
      accept: "application/json",
      ...(isJson ? { "content-type": "application/json" } : {}),
      ...init.headers,
    },
    ...init,
  });
  const data = await parseResponse(response);
  if (!response.ok) {
    const message = data && typeof data === "object" && "message" in data
      ? String((data as { message: unknown }).message)
      : `Request failed with ${response.status}`;
    throw new PortalApiError(response.status, message, data);
  }
  return data as T;
}

export const devPortalAuth = {
  session: () => request<PortalSession>(`${PORTAL_PREFIX}/auth/session`),
  login: (username: string, password: string) => request(`${PORTAL_PREFIX}/auth/login`, {
    method: "POST",
    body: JSON.stringify({ username, password }),
  }),
  verifyMfa: (totpCode: string) => request(`${PORTAL_PREFIX}/auth/mfa`, {
    method: "POST",
    body: JSON.stringify({ totpCode }),
  }),
  logout: () => request<void>(`${PORTAL_PREFIX}/auth/logout`, { method: "POST" }),
};

export const devPortalApi = {
  get: <T>(path: string) => request<T>(`${CORE_PREFIX}${path}`),
  post: <T>(path: string, payload?: unknown) => request<T>(`${CORE_PREFIX}${path}`, {
    method: "POST",
    body: payload === undefined ? undefined : JSON.stringify(payload),
  }),
  put: <T>(path: string, payload: unknown) => request<T>(`${CORE_PREFIX}${path}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  }),
  delete: <T>(path: string) => request<T>(`${CORE_PREFIX}${path}`, { method: "DELETE" }),
};
