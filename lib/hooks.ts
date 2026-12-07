"use client";
import { useCallback, useEffect, useState } from "react";
import { api, errorText } from "./api";
export function useResource<T>(path: string | null, key = "") {
  const [data, setData] = useState<T | null>(null), [error, setError] = useState(""), [loading, setLoading] = useState(Boolean(path)), [version, setVersion] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      setError(""); setData(null); setLoading(Boolean(path));
      if (!path) return;
      try { const result = await api<T>(path, { signal: controller.signal }); if (!controller.signal.aborted) setData(result); }
      catch (cause) { if (!controller.signal.aborted) setError(errorText(cause)); }
      finally { if (!controller.signal.aborted) setLoading(false); }
    }
    void load(); return () => controller.abort();
  }, [path, key, version]);
  const refresh = useCallback(() => setVersion((value) => value + 1), []);
  return { data, error, loading, refresh, setData };
}
export function useAction() {
  const [busy, setBusy] = useState(false), [error, setError] = useState(""), [message, setMessage] = useState("");
  async function run(action: () => Promise<void>) { if (busy) return; setBusy(true); setError(""); setMessage(""); try { await action(); } catch (cause) { setError(errorText(cause)); } finally { setBusy(false); } }
  return { busy, error, message, setError, setMessage, run };
}
