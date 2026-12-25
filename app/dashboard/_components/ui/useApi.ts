"use client";

import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "@/lib/api/home/client";

export function useApi<T>(path: string) {
  const [state, setState] = useState<{ path?: string; data?: T; error?: string }>({});
  const [version, setVersion] = useState(0);
  const reload = useCallback(() => setVersion((v) => v + 1), []);

  useEffect(() => {
    let active = true;
    api<T>(path)
      .then((data) => active && setState({ path, data }))
      .catch((e: Error) => active && setState({ path, error: e.message }));
    return () => { active = false; };
  }, [path, version]);

  return { data: state.data, error: state.error, loading: state.path !== path, reload };
}

// mutation + toast
export async function act(path: string, method: string, body: unknown, message: string, done?: () => void) {
  try {
    await api(path, method, body);
    toast.success(message);
    done?.();
    return true;
  } catch (e) {
    toast.error(e instanceof Error ? e.message : "Something went wrong");
    return false;
  }
}