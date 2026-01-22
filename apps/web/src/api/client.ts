// edgeroom/apps/web/src/api/client.ts
export type ApiError = {
  code?: string;
  message: string;
  details?: unknown;
};

type ApiSuccess<T> = { success: true; data: T };
type ApiFailure = { success: false; error: ApiError };

export class HttpError extends Error {
  status: number;
  body?: unknown;

  constructor(status: number, message: string, body?: unknown) {
    super(message);
    this.status = status;
    this.body = body;
  }
}

async function parseJsonSafely(response: Response): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

export async function requestJson<T>(
  input: RequestInfo | URL,
  init?: RequestInit
): Promise<T> {
  const baseUrl = (import.meta.env.VITE_API_BASE as string | undefined) ?? "";
  const resolvedInput =
    typeof input === "string" && input.startsWith("/")
      ? `${baseUrl}${input}`
      : input;
  const response = await fetch(resolvedInput, {
    headers: {
      "content-type": "application/json",
      ...(init?.headers ?? {}),
    },
    ...init,
  });

  const body = await parseJsonSafely(response);
  if (!response.ok) {
    const message =
      typeof body === "object" && body && "error" in body
        ? String((body as { error?: ApiError }).error?.message ?? "Request failed")
        : `HTTP ${response.status}`;
    throw new HttpError(response.status, message, body);
  }

  if (typeof body === "object" && body && "success" in body) {
    const envelope = body as ApiSuccess<T> | ApiFailure;
    if (envelope.success) return envelope.data;
    throw new HttpError(500, envelope.error.message, envelope);
  }

  return body as T;
}
