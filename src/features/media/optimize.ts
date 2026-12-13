export interface ImageOptimizationOptions {
  maxWidth?: number;
  maxHeight?: number;
  quality?: number;
  targetMaxBytes?: number;
}

export interface OptimizedImageResult {
  blob: Blob;
  mimeType: string;
  width: number;
  height: number;
  originalBytes: number;
  optimizedBytes: number;
}

const ALLOWED_INPUT_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/avif']);

/**
 * Client-side image optimization pipeline:
 * - Validates MIME type and max input size (15 MB raw ceiling)
 * - Resizes oversized images preserving aspect ratio
 * - Converts to WebP via canvas (stripping EXIF/metadata automatically)
 * - Steps quality down gently if needed to stay near 100–250 KB without sacrificing clarity
 */
export async function optimizeImageForUpload(
  file: File,
  options: ImageOptimizationOptions = {},
): Promise<OptimizedImageResult> {
  if (!ALLOWED_INPUT_TYPES.has(file.type)) {
    throw new Error(`Unsupported image type: ${file.type}`);
  }

  if (file.size > 15 * 1024 * 1024) {
    throw new Error('Source image exceeds 15 MB limit.');
  }

  const maxWidth = options.maxWidth ?? 1600;
  const maxHeight = options.maxHeight ?? 1600;
  const targetMaxBytes = options.targetMaxBytes ?? 250 * 1024;
  let quality = options.quality ?? 0.84;

  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxWidth / bitmap.width, maxHeight / bitmap.height);
  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    bitmap.close();
    throw new Error('Canvas 2D context unavailable.');
  }

  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  const encode = (q: number) =>
    new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (blob) => (blob ? resolve(blob) : reject(new Error('WebP encoding failed.'))),
        'image/webp',
        q,
      );
    });

  let blob = await encode(quality);
  while (blob.size > targetMaxBytes && quality > 0.68) {
    quality = Number((quality - 0.06).toFixed(2));
    blob = await encode(quality);
  }

  return {
    blob,
    mimeType: 'image/webp',
    width,
    height,
    originalBytes: file.size,
    optimizedBytes: blob.size,
  };
}
