import type { ImageMetadata } from 'astro';

/**
 * MDX content components receive image paths as strings (as Keystatic writes them),
 * e.g. "../../assets/images/posts/my-post/before.jpg". Resolve them to imported
 * assets so Astro can optimize them.
 */
const postImages = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/images/posts/**/*.{jpg,jpeg,png,webp,avif,gif}',
  { eager: true },
);

export function resolvePostImage(src: string | ImageMetadata): ImageMetadata {
  if (typeof src !== 'string') return src;
  const marker = 'images/posts/';
  const i = src.indexOf(marker);
  const key = `/src/assets/images/posts/${i >= 0 ? src.slice(i + marker.length) : src.replace(/^\/+/, '')}`;
  const mod = postImages[key];
  if (!mod) throw new Error(`Post image not found: ${src} (looked for ${key})`);
  return mod.default;
}
