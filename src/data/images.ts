import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/*.{jpg,png}', { eager: true });

/** Looks up an image in src/assets by file name. Returns undefined if the file is missing. */
export const findImage = (name: string): ImageMetadata | undefined =>
  files[`../assets/${name}`]?.default;
