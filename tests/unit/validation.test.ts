import { describe, expect, it } from 'vitest';
import { mediaUploadValidationSchema, signInSchema } from '@/lib/validation/schemas';

describe('signInSchema', () => {
  it('accepts valid credentials', () => {
    const result = signInSchema.safeParse({
      email: 'owner@baharfoods.example',
      password: 'strong-password-123',
    });
    expect(result.success).toBe(true);
  });

  it('rejects short password and invalid email', () => {
    const result = signInSchema.safeParse({
      email: 'not-an-email',
      password: '123',
    });
    expect(result.success).toBe(false);
  });
});

describe('mediaUploadValidationSchema', () => {
  it('rejects files over 5 MB or unsupported mime types', () => {
    expect(
      mediaUploadValidationSchema.safeParse({
        mimeType: 'image/webp',
        byteSize: 6 * 1024 * 1024,
      }).success,
    ).toBe(false);

    expect(
      mediaUploadValidationSchema.safeParse({
        mimeType: 'application/pdf',
        byteSize: 1024,
      }).success,
    ).toBe(false);
  });
});
