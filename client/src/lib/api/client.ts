import type {
  ApiErrorResponse,
  ApiResponse,
  PaginatedResponse,
  PaginationMeta,
} from "@/types/contracts";

export const DEFAULT_TIMEOUT_MS = 15_000;
export const UPLOAD_TIMEOUT_MS = 60_000;

export function getApiBaseUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_API_URL ||
    process.env.NEXT_PUBLIC_BASE_API ||
    "http://localhost:5000/api/v1";
  return raw.replace(/\/$/, "");
}

export class ApiClientError extends Error {
  public readonly status: number;
  public readonly code: string;
  public readonly details?: Record<string, string[] | string>;

  constructor(
    message: string,
    status: number,
    code = "INTERNAL_ERROR",
    details?: Record<string, string[] | string>,
  ) {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export interface ApiFetchOptions extends RequestInit {
  timeoutMs?: number;
  token?: string;
  next?: NextFetchRequestConfig;
}

function mergeAbortSignals(
  externalSignal: AbortSignal | null | undefined,
  timeoutMs: number,
): { signal: AbortSignal; cleanup: () => void } {
  const controller = new AbortController();
  const timer = setTimeout(() => {
    controller.abort(new Error(`Request timed out after ${timeoutMs}ms`));
  }, timeoutMs);

  const onExternalAbort = () => {
    controller.abort(externalSignal?.reason);
  };

  if (externalSignal) {
    if (externalSignal.aborted) {
      clearTimeout(timer);
      controller.abort(externalSignal.reason);
    } else {
      externalSignal.addEventListener("abort", onExternalAbort, { once: true });
    }
  }

  return {
    signal: controller.signal,
    cleanup: () => {
      clearTimeout(timer);
      if (externalSignal) {
        externalSignal.removeEventListener("abort", onExternalAbort);
      }
    },
  };
}

async function parseErrorResponse(res: Response): Promise<ApiClientError> {
  const text = await res.text().catch(() => "");
  if (text) {
    try {
      const parsed = JSON.parse(text) as Partial<ApiErrorResponse> & {
        error?: { code?: string; details?: Record<string, string[] | string> } | string;
      };
      const code =
        typeof parsed.error === "object" && parsed.error?.code
          ? parsed.error.code
          : "INTERNAL_ERROR";
      const details =
        typeof parsed.error === "object" ? parsed.error?.details : undefined;
      const message =
        parsed.message ||
        (typeof parsed.error === "string" ? parsed.error : "") ||
        `Request failed (${res.status})`;
      return new ApiClientError(message, res.status, code, details);
    } catch {
      return new ApiClientError(text, res.status);
    }
  }
  return new ApiClientError(`Request failed (${res.status})`, res.status);
}

export async function apiFetchRaw(
  path: string,
  options: ApiFetchOptions = {},
): Promise<Response> {
  const { timeoutMs = DEFAULT_TIMEOUT_MS, token, headers, signal, ...rest } =
    options;

  const url = path.startsWith("http")
    ? path
    : `${getApiBaseUrl()}${path.startsWith("/") ? path : `/${path}`}`;

  const mergedHeaders = new Headers(headers);
  if (token) {
    mergedHeaders.set("Authorization", `Bearer ${token}`);
  }
  if (
    rest.body &&
    !(rest.body instanceof FormData) &&
    !mergedHeaders.has("Content-Type")
  ) {
    mergedHeaders.set("Content-Type", "application/json");
  }

  const { signal: combinedSignal, cleanup } = mergeAbortSignals(
    signal,
    timeoutMs,
  );

  try {
    const res = await fetch(url, {
      ...rest,
      headers: mergedHeaders,
      signal: combinedSignal,
    });

    if (!res.ok) {
      throw await parseErrorResponse(res);
    }

    return res;
  } catch (err) {
    if (err instanceof ApiClientError) throw err;
    if (err instanceof Error && err.name === "AbortError") {
      throw new ApiClientError(
        `Request timed out after ${timeoutMs}ms`,
        408,
        "REQUEST_TIMEOUT",
      );
    }
    throw err;
  } finally {
    cleanup();
  }
}

export async function apiFetch<T>(
  path: string,
  options: ApiFetchOptions = {},
): Promise<T> {
  const res = await apiFetchRaw(path, options);
  const body = (await res.json()) as ApiResponse<T> | T;
  if (
    body &&
    typeof body === "object" &&
    "success" in body &&
    "data" in body
  ) {
    return (body as ApiResponse<T>).data;
  }
  return body as T;
}

export interface PaginatedResult<T> {
  data: T[];
  meta: PaginationMeta;
}

export async function apiFetchPaginated<T>(
  path: string,
  options: ApiFetchOptions = {},
): Promise<PaginatedResult<T>> {
  const res = await apiFetchRaw(path, options);
  const body = (await res.json()) as PaginatedResponse<T>;
  return {
    data: Array.isArray(body.data) ? body.data : [],
    meta: body.meta ?? {
      page: 1,
      limit: 12,
      totalItems: 0,
      totalPages: 0,
      hasNextPage: false,
      hasPrevPage: false,
    },
  };
}
