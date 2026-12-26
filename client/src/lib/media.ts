export function inferImageMimeFromBase64(base64: string): string {
  const s = base64.trim();
  if (s.startsWith("/9j/")) return "image/jpeg";
  if (s.startsWith("iVBORw0KGgo")) return "image/png";
  if (s.startsWith("R0lGOD")) return "image/gif";
  if (s.startsWith("UklGR")) return "image/webp";
  return "image/jpeg";
}

export function toImageSrc(value?: string | File | null): string | null {
  if (!value) return null;
  if (typeof value !== "string") return null;

  const v = value.trim();
  if (!v) return null;
  if (v.startsWith("data:")) return v;
  if (v.startsWith("http://") || v.startsWith("https://") || v.startsWith("/"))
    return v;

  const mime = inferImageMimeFromBase64(v);
  return `data:${mime};base64,${v}`;
}

export function toPdfHref(value?: string | File | null): string | null {
  if (!value) return null;
  if (typeof value !== "string") return null;

  const v = value.trim();
  if (!v) return null;
  if (v.startsWith("data:")) return v;
  if (v.startsWith("http://") || v.startsWith("https://") || v.startsWith("/"))
    return v;

  return `data:application/pdf;base64,${v}`;
}

