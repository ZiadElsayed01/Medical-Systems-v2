export function getBase64ImageSrc(base64: string) {
  if (!base64) return "";

  // SVG
  if (base64.trim().startsWith("PHN2Zy")) {
    return `data:image/svg+xml;base64,${base64}`;
  }

  // PNG
  if (base64.startsWith("iVBOR")) {
    return `data:image/png;base64,${base64}`;
  }

  // JPG / JPEG
  if (base64.startsWith("/9j/")) {
    return `data:image/jpeg;base64,${base64}`;
  }

  // WEBP
  if (base64.startsWith("UklGR")) {
    return `data:image/webp;base64,${base64}`;
  }

  // fallback
  return `data:image/*;base64,${base64}`;
}
