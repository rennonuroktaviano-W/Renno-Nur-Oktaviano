import { siteConfig } from "@/lib/config";
import { joinUrl } from "@/utils/join-url";

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

/** Titik masuk tunggal untuk permintaan JSON ke backend. */
export async function apiRequest<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  if (!siteConfig.apiUrl) {
    throw new Error("NEXT_PUBLIC_API_URL belum diatur.");
  }

  const headers = new Headers(init.headers);
  headers.set("Accept", "application/json");

  const response = await fetch(joinUrl(siteConfig.apiUrl, path), {
    ...init,
    headers,
  });

  if (!response.ok) {
    throw new ApiError(
      `Permintaan API gagal (${response.status}).`,
      response.status,
    );
  }

  return (await response.json()) as T;
}
