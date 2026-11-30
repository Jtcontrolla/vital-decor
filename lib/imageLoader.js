// Global next/image loader. Unsplash IDs are resized + format-negotiated (AVIF/WebP)
// by Unsplash's CDN; local paths are served as-is.
export default function imageLoader({ src, width, quality }) {
  if (src.startsWith("/") || src.startsWith("blob:") || src.startsWith("data:")) return src;
  const base = src.startsWith("http") ? src : `https://images.unsplash.com/photo-${src}`;
  const sep = base.includes("?") ? "&" : "?";
  return `${base}${sep}auto=format&fit=crop&w=${width}&q=${quality || 72}`;
}
