import type { PaginationMeta } from "../types/contracts";

export interface ParsedPagination {
  page: number;
  limit: number;
  skip: number;
  sort: Record<string, 1 | -1>;
}

const MAX_LIMIT = 100;
const DEFAULT_LIMIT = 12;

export function parsePagination(
  query: Record<string, unknown>,
  options?: { defaultLimit?: number; allowedSortFields?: string[]; defaultSort?: string },
): ParsedPagination {
  const defaultLimit = options?.defaultLimit ?? DEFAULT_LIMIT;
  const rawPage = Number(query.page ?? 1);
  const rawLimit = Number(query.limit ?? query.size ?? defaultLimit);

  const page = Number.isFinite(rawPage) && rawPage >= 1 ? Math.floor(rawPage) : 1;
  const limit =
    Number.isFinite(rawLimit) && rawLimit >= 1
      ? Math.min(Math.floor(rawLimit), MAX_LIMIT)
      : defaultLimit;

  const skip = (page - 1) * limit;

  const sortParam =
    typeof query.sort === "string" && query.sort.trim()
      ? query.sort.trim()
      : (options?.defaultSort ?? "-createdAt");

  const allowed = options?.allowedSortFields ?? ["createdAt", "name", "isBestSeller"];
  const sort: Record<string, 1 | -1> = {};

  for (const token of sortParam.split(",")) {
    const trimmed = token.trim();
    if (!trimmed) continue;
    const desc = trimmed.startsWith("-");
    const field = desc ? trimmed.slice(1) : trimmed;
    if (allowed.includes(field)) {
      sort[field] = desc ? -1 : 1;
    }
  }

  if (Object.keys(sort).length === 0) {
    sort.createdAt = -1;
  }

  // Always include deterministic _id tiebreaker so pagination never duplicates rows with equal timestamps
  if (!("_id" in sort)) {
    sort._id = -1;
  }

  return { page, limit, skip, sort };
}

export function buildPaginationMeta(
  page: number,
  limit: number,
  totalItems: number,
): PaginationMeta {
  const totalPages = totalItems === 0 ? 0 : Math.ceil(totalItems / limit);
  return {
    page,
    limit,
    totalItems,
    totalPages,
    hasNextPage: page < totalPages,
    hasPrevPage: page > 1,
  };
}

export function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\u0600-\u06FF]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}
