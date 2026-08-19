import { useCallback, useEffect, useState } from "react";
import { devPortalApi } from "./sharedBffClient";

type ListResponse<T> = T[] | { items?: T[]; content?: T[]; data?: T[] };
type RawApiKey = Record<string, unknown>;

export type LiveApiKey = {
  id: string;
  name: string;
  env: string;
  status: string;
  lastUsed: string;
  expiresAt: string;
  masked: string;
};

function text(raw: RawApiKey, keys: string[], fallback = "") {
  for (const key of keys) {
    const value = raw[key];
    if (value !== undefined && value !== null && String(value).length > 0) return String(value);
  }
  return fallback;
}

function items<T>(response: ListResponse<T>): T[] {
  if (Array.isArray(response)) return response;
  return response.items ?? response.content ?? response.data ?? [];
}

function mask(value: string) {
  if (!value) return "key_****";
  if (value.length <= 8) return `${value.slice(0, 2)}••••`;
  return `${value.slice(0, 8)}••••${value.slice(-4)}`;
}

function normalize(raw: RawApiKey, index: number): LiveApiKey {
  const id = text(raw, ["id", "keyId", "clientId"], `api-key-${index + 1}`);
  const name = text(raw, ["name", "label", "description"], id);
  const status = text(raw, ["status", "state"], "Active");
  return {
    id,
    name,
    env: text(raw, ["environment", "env"], "Production"),
    status,
    lastUsed: text(raw, ["lastUsed", "lastUsedAt", "updatedAt"], "Unknown"),
    expiresAt: text(raw, ["expiresAt", "expiry", "validUntil"], status.toLowerCase() === "revoked" ? "Revoked" : "Never"),
    masked: text(raw, ["masked", "maskedKey", "prefix"], mask(id)),
  };
}

export function useLiveApiKeys() {
  const [data, setData] = useState<LiveApiKey[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await devPortalApi.get<ListResponse<RawApiKey>>("/api/admin/api-keys");
      setData(items(response).map(normalize));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load API keys");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refetch();
  }, [refetch]);

  return { data, loading, error, refetch };
}
