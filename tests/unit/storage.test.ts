import { describe, expect, it } from 'vitest';
import { buildUniqueStoragePath, sanitizeStorageSegment } from '@/features/media/storage';

describe('storage path utilities', () => {
  it('sanitizes unsafe path characters', () => {
    expect(sanitizeStorageSegment('Kesar Pedha (1).JPG')).toBe('kesar-pedha-1-.jpg');
    expect(sanitizeStorageSegment('../../etc/passwd')).toBe('etc-passwd');
  });

  it('builds unique foldered storage paths', () => {
    const path = buildUniqueStoragePath('Kesar Pedha.webp', 'sweets');
    expect(path.startsWith('sweets/kesar-pedha-')).toBe(true);
    expect(path.endsWith('.webp')).toBe(true);
  });
});
