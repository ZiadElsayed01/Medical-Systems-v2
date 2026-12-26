export function buildProductsHref(params: {
  company?: string | null;
  page?: number | null;
  /** Product name search (substring, case-insensitive on server) */
  q?: string | null;
}) {
  const search = new URLSearchParams();

  const company = params.company?.trim();
  if (company) search.set("company", company);

  const q = params.q?.trim();
  if (q) search.set("q", q);

  const page = params.page ?? 1;
  if (page && page > 1) search.set("page", String(page));

  const qs = search.toString();
  return qs ? `/products?${qs}` : "/products";
}

