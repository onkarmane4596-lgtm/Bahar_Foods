import { createClient } from '@/lib/supabase/client';

export interface UploadMediaInput {
  file: Blob;
  fileName: string;
  mimeType: string;
  folder?: string;
}

export interface UploadedMediaResult {
  provider: 'supabase' | 'r2' | 's3';
  bucket: string;
  path: string;
  publicUrl: string;
  byteSize: number;
  mimeType: string;
}

/**
 * Storage provider abstraction so media storage can migrate from Supabase Storage
 * to Cloudflare R2 or another S3-compatible provider without changing callers.
 */
export interface MediaStorageProvider {
  readonly providerName: 'supabase' | 'r2' | 's3';
  upload(input: UploadMediaInput): Promise<UploadedMediaResult>;
  remove(path: string): Promise<void>;
  getPublicUrl(path: string): string;
}

const DEFAULT_BUCKET = 'product-media';

export function sanitizeStorageSegment(value: string): string {
  return value
    .toLowerCase()
    .replace(/\.{2,}/g, '-')
    .replace(/[^a-z0-9._-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

export function buildUniqueStoragePath(fileName: string, folder = 'products'): string {
  const safeFolder = sanitizeStorageSegment(folder) || 'products';
  const ext = fileName.includes('.') ? fileName.split('.').pop() : 'webp';
  const base = sanitizeStorageSegment(fileName.replace(/\.[^.]+$/, '')) || 'asset';
  const uniqueSuffix = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  return `${safeFolder}/${base}-${uniqueSuffix}.${sanitizeStorageSegment(ext || 'webp')}`;
}

export class SupabaseMediaStorageProvider implements MediaStorageProvider {
  readonly providerName = 'supabase' as const;
  private readonly bucket: string;

  constructor(bucket = DEFAULT_BUCKET) {
    this.bucket = bucket;
  }

  async upload(input: UploadMediaInput): Promise<UploadedMediaResult> {
    const supabase = createClient();
    const path = buildUniqueStoragePath(input.fileName, input.folder);

    const { error } = await supabase.storage.from(this.bucket).upload(path, input.file, {
      contentType: input.mimeType,
      cacheControl: '31536000',
      upsert: false,
    });

    if (error) {
      throw new Error(`Storage upload failed: ${error.message}`);
    }

    return {
      provider: this.providerName,
      bucket: this.bucket,
      path,
      publicUrl: this.getPublicUrl(path),
      byteSize: input.file.size,
      mimeType: input.mimeType,
    };
  }

  async remove(path: string): Promise<void> {
    const supabase = createClient();
    const { error } = await supabase.storage.from(this.bucket).remove([path]);
    if (error) {
      throw new Error(`Storage delete failed: ${error.message}`);
    }
  }

  getPublicUrl(path: string): string {
    const supabase = createClient();
    const { data } = supabase.storage.from(this.bucket).getPublicUrl(path);
    return data.publicUrl;
  }
}

export function getMediaStorageProvider(): MediaStorageProvider {
  return new SupabaseMediaStorageProvider(DEFAULT_BUCKET);
}
